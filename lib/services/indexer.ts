import { supabase } from "../supabase/client";

/**
 * SHADOW INDEXER SERVICE
 * 
 * Logic to "Sync" data from the Lens Protocol (Source of Truth)
 * into your Supabase database (Performance Cache).
 */
export const IndexerService = {
  /**
   * Syncs a single Feed (sub-category) from Lens.
   * This is usually triggered when a user visits a feed, or via a cron job.
   */
  async syncFeed(subCategoryId: string) {
    // 1. Get the Lens address for this sub-category
    const { data: subCategory, error: scError } = await supabase
      .from("sub_categories")
      .select("lens_feed_address, id")
      .eq("id", subCategoryId)
      .single();

    if (scError || !subCategory) {
      console.error("Indexer: Could not find sub-category", subCategoryId);
      return;
    }

    const lensAddress = subCategory.lens_feed_address;
    console.log(`Indexer: Syncing Lens Feed: ${lensAddress}`);

    // 2. Fetch from Lens V3 API (GraphQL)
    // POLICY: We fetch the latest 50 publications for now.
    const query = `
      query GetPublications($address: EvmAddress!) {
        publications(request: {
          where: {
            from: [$address]
          },
          limit: Fifty
        }) {
          items {
            ... on Post {
              id
              metadata {
                ... on TextOnlyMetadataV3 {
                  content
                  title
                }
              }
              by {
                appId
                ownedBy {
                  address
                }
              }
              createdAt
              stats {
                comments
              }
            }
          }
        }
      }
    `;

    try {
      const response = await fetch("https://api-v3.lens.dev", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          variables: { address: lensAddress }
        })
      });

      const result = await response.json();
      const publications = result.data?.publications?.items || [];

      console.log(`Indexer: Found ${publications.length} publications on Lens.`);

      // 3. Upsert into Supabase
      for (const pub of publications) {
        // Map Lens metadata to our Topic schema
        const topicData = {
          sub_category_id: subCategory.id,
          root_post_id: pub.id,
          title: pub.metadata?.title || "Untitled Research",
          summary: pub.metadata?.content?.slice(0, 500) || "",
          author_address: pub.by?.ownedBy?.address || "0x0",
          slug: `lens-${pub.id}`, // Simple slug generator
          replies_count: pub.stats?.comments || 0,
          created_at: pub.createdAt
        };

        const { error: upsertError } = await supabase
          .from("topics")
          .upsert(topicData, { onConflict: "root_post_id" });

        if (upsertError) {
          console.error("Indexer: Failed to upsert topic", pub.id, upsertError);
        }
      }

      // 4. Update the sub-category topic count
      await supabase
        .from("sub_categories")
        .update({ topics_count: publications.length })
        .eq("id", subCategoryId);

      return { success: true, count: publications.length };
    } catch (error) {
      console.error("Indexer: Network error during sync", error);
      return { success: false, error };
    }
  }
};
