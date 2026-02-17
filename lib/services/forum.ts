import { supabase } from "../supabase/client";

/**
 * Service to handle all forum data fetching from Supabase (Shadow Index).
 */
export const ForumService = {
  /**
   * Fetches all root categories and their sub-categories.
   */
  async getForumHierarchy() {
    const { data, error } = await supabase
      .from("root_categories")
      .select(`
        *,
        sub_categories (*)
      `)
      .order("display_order", { ascending: true });

    if (error) throw error;
    return data;
  },

  /**
   * Fetches a specific feed (sub-category) with its topics.
   */
  async getFeed(feedId: string) {
    const { data, error } = await supabase
      .from("sub_categories")
      .select(`
        *,
        root_categories (name),
        topics (*)
      `)
      .eq("id", feedId)
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Fetches a single topic (thread) and all its replies.
   */
  async getTopic(topicIdOrSlug: string) {
    // Try slug first, then ID
    const { data: topic, error: topicError } = await supabase
      .from("topics")
      .select(`
        *,
        sub_categories (name, id, root_categories (name))
      `)
      .or(`slug.eq.${topicIdOrSlug},id.eq.${topicIdOrSlug}`)
      .single();

    if (topicError) throw topicError;

    const { data: replies, error: repliesError } = await supabase
      .from("topic_replies")
      .select("*")
      .eq("topic_id", topic.id)
      .order("created_at", { ascending: true });

    if (repliesError) throw repliesError;

    return { ...topic, replies };
  }
};
