import { Address } from "viem";

/**
 * Domain types for the Society Protocol Forum.
 * These bridge the gap between Lens Primitives and Business Logic.
 */

export interface RootCategory {
  id: string;
  name: string;
  description?: string;
  lensGroupAddress: Address;
  isGated: boolean;
  isEncrypted: boolean;
  displayOrder: number;
}

export interface SubCategory {
  id: string;
  rootCategoryId: string;
  name: string;
  description?: string;
  lensFeedAddress: Address;
  topicsCount: number;
  displayOrder: number;
}

export interface Topic {
  id: string;
  subCategoryId: string;
  rootPostId: string;
  title: string;
  summary?: string;
  authorAddress: Address;
  slug: string;
  repliesCount: number;
  isPinned: boolean;
  isLocked: boolean;
  createdAt: string;
}

export interface Reply {
  id: string;
  topicId: string;
  postId: string;
  authorAddress: Address;
  contentPreview?: string;
  createdAt: string;
}

export type ForumState = {
  categories: RootCategory[];
  activeSubCategory?: SubCategory;
  activeTopic?: Topic;
};
