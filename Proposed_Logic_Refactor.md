# Proposed Service Refactor: Sections & Topics

This document re-implements the core services using the new nomenclature and structural hierarchy.

## 1. Section Service (Formerly Community Service)

Bridging the Business `Section` to the Lens `Group`.

```typescript
// FILE: lib/services/section-service.ts
/**
 * Fetches the core sections (General, Technical) for the forum.
 * @lensPrimitive Group
 */
export async function getForumSections(): Promise<SectionResult> {
  try {
    // 1. Fetch sections from Supabase shadow index
    const dbSections = await fetchSectionsFromDb();

    // 2. Hydrate with Lens Group data (stats, rules)
    const hydratedSections = await Promise.all(
      dbSections.map(async (section) => {
        const groupStats = await fetchGroupStatsFromLens(
          section.lens_group_address,
        );
        return adaptGroupToSection(section, groupStats);
      }),
    );

    return { success: true, sections: hydratedSections };
  } catch (error) {
    console.error("Failed to fetch sections:", error);
    return { success: false, error: "Forum infrastructure failure" };
  }
}
```

## 2. Topic Service (Formerly Thread Service)

Bridging the Business `Topic` to the Lens `Post` (Article).

```typescript
// FILE: lib/services/topic-service.ts
/**
 * Publishes a new topic to a specific category.
 * @lensPrimitive Article
 * @lensPrimitive Feed (Category)
 */
export async function publishTopicAsArticle(
  category: Category,
  formData: FormData,
  sessionClient: SessionClient,
  walletClient: WalletClient,
): Promise<PublishResult> {
  try {
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    // 1. Generate SEO Slug
    const slug = await generateTopicSlug(title);

    // 2. Create Article on Lens (Targeting the Category's Feed Address)
    const articleResult = await createLensArticle(
      {
        title,
        content,
        feedAddress: category.lens_feed_address, // The Category Feed
        slug,
      },
      sessionClient,
      walletClient,
    );

    if (!articleResult.success) return articleResult;

    // 3. Persist to Supabase Shadow Indexer
    await persistTopicInDb({
      category_id: category.id,
      root_post_id: articleResult.post.id,
      title,
      slug,
      author: articleResult.post.author.address,
    });

    return { success: true, topicSlug: slug };
  } catch (error) {
    return { success: false, error: "Failed to publish topic" };
  }
}
```
