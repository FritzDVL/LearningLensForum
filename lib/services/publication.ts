import { LENS_APP_ID } from "../lens/constants";
import { supabase } from "../supabase/client";

/**
 * PUBLICATION SERVICE
 * 
 * Handles reading from and writing to the Lens Social Graph.
 * When a user "Posts" a new thread, this service coordinates:
 * 1. Metadata creation
 * 2. On-chain broadcasting
 * 3. Supabase sync
 */
export const PublicationService = {
  /**
   * Constructs the metadata for a Lens V3 Publication.
   * This follow the Lens Metadata Standard (TextOnlyMetadataV3).
   */
  createPublicationMetadata(title: string, content: string, authorAddress: string) {
    return {
      version: "3.0.0",
      metadata_id: crypto.randomUUID(),
      content: content,
      name: title,
      title: title,
      mainContentFocus: "TEXT_ONLY",
      locale: "en",
      appId: LENS_APP_ID,
      attributes: [
        {
          key: "app",
          value: "Society Protocol Forum",
          type: "STRING"
        }
      ]
    };
  },

  /**
   * Broadcasts a post to the Lens API.
   * Note: In a real app, this requires the user to have a valid Session.
   */
  async broadcastPost(feedAddress: string, metadataUri: string, sessionClient: any) {
    console.log(`Broadcasting to Lens Feed: ${feedAddress} from App: ${LENS_APP_ID}`);
    
    // This is a conceptual GraphQL mutation for Lens V3
    const mutation = `
      mutation Post($request: PostRequest!) {
        post(request: $request) {
          ... on SponsoredTransactionRequest {
            hash
            typedData {
              id
              expiresAt
              typedData {
                types {
                  Post {
                    name
                    type
                  }
                }
                domain {
                  name
                  chainId
                  version
                  verifyingContract
                }
                value {
                  nonce
                  deadline
                  metadataUri
                  feed
                }
              }
            }
          }
        }
      }
    `;

    // In a real implementation with the SDK:
    // const result = await post(sessionClient, {
    //   feed: feedAddress,
    //   metadataUri: metadataUri,
    // });
    // return result;

    return { 
      message: "Ready for Wallet Signature", 
      metadataUri, 
      feedAddress,
      appId: LENS_APP_ID 
    };
  },

  /**
   * Once the blockchain confirms the post, we sync it to Supabase immediately
   * so other users don't have to wait for the indexer.
   */
  async syncPostToLocalCache(topicData: any) {
    const { data, error } = await supabase
      .from("topics")
      .insert([topicData])
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};
