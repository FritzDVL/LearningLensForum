# Refactoring & Nomenclature Guide

To avoid the "nomenclature mess" of previous attempts, we will adopt a strict **Cross-Layer Mapping Strategy**. This ensures we always know which Business Concept maps to which Lens Primitive.

## 1. The Nomenclature Map

| Layer      | Frontend (UI)  | Business Logic (App) | Blockchain (Lens Primitive) |
| :--------- | :------------- | :------------------- | :-------------------------- |
| **Root**   | Category       | `Category`           | `Group`                     |
| **Branch** | Sub-Category   | `SubCategory`        | `Feed`                      |
| **Leaf**   | Topic / Thread | `Topic`              | `Post` (Article)            |
| **Stem**   | Reply          | `Comment`            | `Post` (CommentOn)          |

## 2. Naming Conventions

### File Naming

We will use a **Primitive Suffix** for files that bridge the gap.

- `lib/services/category-group-service.ts`: (Business: Category | Primitive: Group)
- `lib/services/subcategory-feed-service.ts`: (Business: SubCategory | Primitive: Feed)
- `lib/services/topic-article-service.ts`: (Business: Topic | Primitive: Article)

### Function Naming

Use a `verbBusinessAsPrimitive` pattern:

- `createCategoryAsGroup()`
- `fetchSubCategoryAsFeed()`
- `publishTopicAsArticle()`

### JSDoc Tagging

Every bridging function must have a `@lensPrimitive` tag:

```typescript
/**
 * Creates a new forum category.
 * @lensPrimitive Feed
 */
export async function createCategory(...) { ... }
```

## 3. Transition Rules

1. **Never** use the word "Community" in new code.
2. **Never** expose Lens primitive names (Group/Feed) to the Frontend. The UI only knows about "Categories" and "Sub-Categories."
3. **Always** include the Lens Primitive in the variable name when working in `lib/external`:
   - `const forumCategoryGroup = await fetchGroup(...)`
   - `const paperSubCategoryFeed = await fetchFeed(...)`
