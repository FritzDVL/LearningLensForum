Directory structure:
└── lens-forum-app/
├── components.json
├── next.config.mjs
├── package.json
├── pnpm-workspace.yaml
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── .env.example
├── .eslintrc.json
├── .prettierignore
├── .prettierrc.js
├── app/
│ ├── globals.css
│ ├── layout.tsx
│ ├── page.tsx
│ ├── actions/
│ │ └── revalidate-path.ts
│ ├── communities/
│ │ ├── page.tsx
│ │ ├── [address]/
│ │ │ ├── page.tsx
│ │ │ ├── edit/
│ │ │ │ └── page.tsx
│ │ │ └── new-thread/
│ │ │ └── page.tsx
│ │ └── new/
│ │ └── page.tsx
│ ├── notifications/
│ │ └── page.tsx
│ ├── reply/
│ │ └── [replyId]/
│ │ └── page.tsx
│ ├── rewards/
│ │ └── page.tsx
│ ├── terms/
│ │ └── page.tsx
│ ├── thread/
│ │ └── [slug]/
│ │ ├── page.tsx
│ │ └── edit/
│ │ └── page.tsx
│ └── u/
│ └── [username]/
│ └── page.tsx
├── components/
│ ├── assets/
│ │ ├── hey-logo.tsx
│ │ └── lensreputation-logo.tsx
│ ├── auth/
│ │ ├── login-connect-button.tsx
│ │ └── login-lens-accounts-dialog.tsx
│ ├── communities/
│ │ ├── community-creation-tips.tsx
│ │ ├── display/
│ │ │ ├── community-header-actions.tsx
│ │ │ ├── community-header.tsx
│ │ │ ├── community-leave-dialog.tsx
│ │ │ ├── community-moderators.tsx
│ │ │ ├── community-nav-actions.tsx
│ │ │ ├── community-owner.tsx
│ │ │ ├── community-sidebar.tsx
│ │ │ ├── join-community-button.tsx
│ │ │ ├── leave-community-button.tsx
│ │ │ └── new-thread-button.tsx
│ │ ├── forms/
│ │ │ ├── community-create-form.tsx
│ │ │ ├── community-create-rules-form.tsx
│ │ │ └── rules/
│ │ │ ├── membership-approval-rule-form.tsx
│ │ │ ├── rule-type-select.tsx
│ │ │ ├── simple-payment-rule-form.tsx
│ │ │ └── token-gated-rule-form.tsx
│ │ ├── list/
│ │ │ ├── communities-header.tsx
│ │ │ ├── communities-list.tsx
│ │ │ ├── communities-stats.tsx
│ │ │ ├── communities.tsx
│ │ │ └── community-card.tsx
│ │ ├── rules/
│ │ │ ├── community-rule-details.tsx
│ │ │ ├── community-rule-message.tsx
│ │ │ ├── community-rules-tips.tsx
│ │ │ └── edit/
│ │ │ ├── community-rules-manager.tsx
│ │ │ └── types/
│ │ │ ├── membership-approval-rule-edit-config.tsx
│ │ │ ├── simple-payment-rule-edit-config.tsx
│ │ │ └── token-gated-rule-edit-config.tsx
│ │ ├── settings/
│ │ │ ├── community-access-denied.tsx
│ │ │ ├── community-edit-form.tsx
│ │ │ ├── community-settings-client.tsx
│ │ │ ├── community-settings-tab-panel.tsx
│ │ │ ├── members/
│ │ │ │ ├── community-banned-accounts.tsx
│ │ │ │ ├── community-members-manager.tsx
│ │ │ │ ├── community-members.tsx
│ │ │ │ ├── community-membership-requests.tsx
│ │ │ │ ├── community-user-card.tsx
│ │ │ │ ├── remove-member-dialog.tsx
│ │ │ │ └── unban-member-dialog.tsx
│ │ │ └── moderators/
│ │ │ └── community-moderators-manager.tsx
│ │ └── threads/
│ │ ├── community-thread-card.tsx
│ │ ├── community-threads-list.tsx
│ │ ├── community-threads.tsx
│ │ └── crosspost-switch.tsx
│ ├── editor/
│ │ ├── block-handle.tsx
│ │ ├── code-block-view.tsx
│ │ ├── emojis.ts
│ │ ├── extension.ts
│ │ ├── image-upload-popover.tsx
│ │ ├── image-view.tsx
│ │ ├── inline-menu.tsx
│ │ ├── mention-picker.tsx
│ │ ├── mention-popover.tsx
│ │ ├── mention.tsx
│ │ ├── slash-menu-empty.tsx
│ │ ├── slash-menu-item.tsx
│ │ ├── slash-menu.tsx
│ │ ├── table-handle.tsx
│ │ ├── text-editor.css
│ │ ├── text-editor.tsx
│ │ ├── toolbar-button.tsx
│ │ ├── toolbar.tsx
│ │ └── upload-file.tsx
│ ├── home/
│ │ ├── featured-communities.tsx
│ │ ├── hero-section.tsx
│ │ ├── stats-bar.tsx
│ │ ├── thread-list-item.tsx
│ │ ├── thread-votes-display.tsx
│ │ ├── threads-list.tsx
│ │ └── threads-switcher.tsx
│ ├── layout/
│ │ ├── container.tsx
│ │ ├── footer.tsx
│ │ ├── navbar-desktop.tsx
│ │ ├── navbar-mobile.tsx
│ │ └── navbar.tsx
│ ├── notifications/
│ │ ├── avatar-profile-link.tsx
│ │ ├── mention-notification-item.tsx
│ │ ├── notification-card.tsx
│ │ ├── notification-item.tsx
│ │ ├── notifications-filter.tsx
│ │ ├── notifications-list.tsx
│ │ ├── reaction-notification-item.tsx
│ │ ├── reply-notification-item.tsx
│ │ └── token-distribution-notification-item.tsx
│ ├── pages/
│ │ └── protected-route.tsx
│ ├── profile/
│ │ ├── profile-header.tsx
│ │ ├── profile-joined-communities.tsx
│ │ ├── profile-recent-activity.tsx
│ │ ├── profile-stats.tsx
│ │ ├── profile-tabs-manager.tsx
│ │ ├── profile-tabs.tsx
│ │ └── profile.tsx
│ ├── providers/
│ │ ├── app-provider.tsx
│ │ ├── connect-provider.tsx
│ │ └── web3-provider.tsx
│ ├── reply/
│ │ ├── reply-shared-card.tsx
│ │ ├── reply-to-shared-card.tsx
│ │ └── reply-voting.tsx
│ ├── rewards/
│ │ └── rewards-history.tsx
│ ├── shared/
│ │ ├── content-renderer.tsx
│ │ ├── pagination.tsx
│ │ ├── rules-guidelines.tsx
│ │ ├── status-banner.tsx
│ │ └── tip-gho-popover.tsx
│ ├── theme/
│ │ ├── theme-provider.tsx
│ │ └── theme-toggle.tsx
│ ├── thread/
│ │ ├── join-community-announcement.tsx
│ │ ├── thread-actions.tsx
│ │ ├── thread-card-actions.tsx
│ │ ├── thread-card-info.tsx
│ │ ├── thread-card-reply-box.tsx
│ │ ├── thread-card.tsx
│ │ ├── thread-create-form.tsx
│ │ ├── thread-in-reply-to.tsx
│ │ ├── thread-replies-list.tsx
│ │ ├── thread-reply-actions.tsx
│ │ ├── thread-reply-box.tsx
│ │ ├── thread-reply-card.tsx
│ │ ├── thread-reply-moderator-actions.tsx
│ │ ├── thread-share-dialog.tsx
│ │ ├── thread-sidebar.tsx
│ │ ├── thread-simple-main-card.tsx
│ │ ├── thread-voting.tsx
│ │ ├── thread.tsx
│ │ └── edit/
│ │ └── thread-edit-form.tsx
│ └── ui/
│ ├── accordion.tsx
│ ├── alert-dialog.tsx
│ ├── alert.tsx
│ ├── aspect-ratio.tsx
│ ├── avatar.tsx
│ ├── back-navigation-link.tsx
│ ├── badge.tsx
│ ├── breadcrumb.tsx
│ ├── button.tsx
│ ├── calendar.tsx
│ ├── card.tsx
│ ├── carousel.tsx
│ ├── chart.tsx
│ ├── checkbox.tsx
│ ├── collapsible.tsx
│ ├── command.tsx
│ ├── context-menu.tsx
│ ├── custom-select-item.tsx
│ ├── dialog.tsx
│ ├── drawer.tsx
│ ├── dropdown-menu.tsx
│ ├── form.tsx
│ ├── hover-card.tsx
│ ├── image-upload-input.tsx
│ ├── input-otp.tsx
│ ├── input.tsx
│ ├── label.tsx
│ ├── loading-spinner.tsx
│ ├── menubar.tsx
│ ├── navigation-menu.tsx
│ ├── pagination.tsx
│ ├── popover.tsx
│ ├── progress.tsx
│ ├── radio-group.tsx
│ ├── resizable.tsx
│ ├── scroll-area.tsx
│ ├── select.tsx
│ ├── separator.tsx
│ ├── sheet.tsx
│ ├── sidebar.tsx
│ ├── skeleton.tsx
│ ├── slider.tsx
│ ├── sonner.tsx
│ ├── switch.tsx
│ ├── table.tsx
│ ├── tabs.tsx
│ ├── tags-input.tsx
│ ├── textarea.tsx
│ ├── toast.tsx
│ ├── toggle-group.tsx
│ ├── toggle.tsx
│ ├── tooltip.tsx
│ ├── use-mobile.tsx
│ └── user-search.tsx
├── fragments/
│ ├── index.ts
│ └── notifications.ts
├── hooks/
│ ├── account/
│ │ └── use-profile-account.ts
│ ├── admin/
│ │ └── use-is-admin.ts
│ ├── auth/
│ │ ├── use-login.ts
│ │ ├── use-logout.ts
│ │ └── use-switch-account.ts
│ ├── common/
│ │ ├── use-mobile.tsx
│ │ └── use-voting.ts
│ ├── communities/
│ │ ├── use-add-moderator.ts
│ │ ├── use-community-banned-members.ts
│ │ ├── use-community-members.ts
│ │ ├── use-community-membership-management.ts
│ │ ├── use-community-membership.ts
│ │ ├── use-community-remove-member.ts
│ │ ├── use-community-rules.ts
│ │ ├── use-community-unban-member.ts
│ │ ├── use-is-moderator.ts
│ │ ├── use-join-community.ts
│ │ ├── use-leave-community.ts
│ │ ├── use-remove-moderator.ts
│ │ └── use-request-join-community.ts
│ ├── editor/
│ │ └── use-account-search.ts
│ ├── forms/
│ │ ├── use-community-create-form.ts
│ │ ├── use-community-edit-form.ts
│ │ ├── use-tags-input.ts
│ │ ├── use-thread-create-form.ts
│ │ └── use-thread-edit-form.ts
│ ├── notifications/
│ │ └── use-notifications.ts
│ ├── queries/
│ │ ├── use-community.ts
│ │ ├── use-reply.ts
│ │ ├── use-thread-replies.ts
│ │ └── use-thread.ts
│ ├── replies/
│ │ ├── use-hide-reply.ts
│ │ └── use-reply-create.ts
│ ├── rewards/
│ │ └── use-token-distributions.ts
│ └── threads/
│ ├── use-can-edit-thread.ts
│ └── use-threads-paginated.ts
├── lib/
│ ├── env.ts
│ ├── adapters/
│ │ ├── community-adapter.ts
│ │ ├── reply-adapter.ts
│ │ ├── thread-adapter.ts
│ │ └── token-distribution-adapter.ts
│ ├── domain/
│ │ ├── communities/
│ │ │ └── types.ts
│ │ ├── replies/
│ │ │ ├── content.ts
│ │ │ └── types.ts
│ │ ├── rewards/
│ │ │ └── token-distribution.ts
│ │ ├── rules/
│ │ │ └── types.ts
│ │ └── threads/
│ │ ├── content.ts
│ │ ├── types.ts
│ │ └── validation.ts
│ ├── external/
│ │ ├── grove/
│ │ │ ├── client.ts
│ │ │ └── upload-image.ts
│ │ ├── lens/
│ │ │ ├── admin-session.ts
│ │ │ ├── chain.ts
│ │ │ ├── protocol-client.ts
│ │ │ └── primitives/
│ │ │ ├── accounts.ts
│ │ │ ├── admins.ts
│ │ │ ├── articles.ts
│ │ │ ├── feeds.ts
│ │ │ ├── groups.ts
│ │ │ ├── notifications.ts
│ │ │ ├── posts.ts
│ │ │ └── token-distribution.ts
│ │ ├── prosekit/
│ │ │ ├── markdown.ts
│ │ │ └── helpers/
│ │ │ ├── rehype-join-paragraph.ts
│ │ │ ├── rehype-mention-to-markdown-link.ts
│ │ │ ├── remark-break-handler.ts
│ │ │ └── remark-link-protocol.ts
│ │ ├── slug/
│ │ │ └── generate-slug.ts
│ │ ├── supabase/
│ │ │ ├── client.ts
│ │ │ ├── communities.ts
│ │ │ ├── stats.ts
│ │ │ └── threads.ts
│ │ └── wallets/
│ │ └── admin-wallet.ts
│ ├── services/
│ │ ├── account/
│ │ │ ├── get-account-by-username.ts
│ │ │ └── get-account-stats.ts
│ │ ├── community/
│ │ │ ├── add-moderator.ts
│ │ │ ├── create-community.ts
│ │ │ ├── get-communities-joined.ts
│ │ │ ├── get-communities-paginated.ts
│ │ │ ├── get-community.ts
│ │ │ ├── get-featured-communities.ts
│ │ │ ├── remove-moderator.ts
│ │ │ ├── remove-rule-community.ts
│ │ │ ├── update-community.ts
│ │ │ └── update-rule-community.ts
│ │ ├── membership/
│ │ │ ├── check-community-membership.ts
│ │ │ ├── join-community.ts
│ │ │ └── leave-community.ts
│ │ ├── notifications/
│ │ │ └── get-all-notifications.ts
│ │ ├── reply/
│ │ │ ├── create-reply.ts
│ │ │ ├── get-latest-replies-by-author.ts
│ │ │ ├── get-replies-by-parent-id.ts
│ │ │ ├── get-reply.ts
│ │ │ └── get-thread-replies.ts
│ │ ├── stats/
│ │ │ └── get-forum-statistics.ts
│ │ └── thread/
│ │ ├── create-thread.ts
│ │ ├── get-community-threads.ts
│ │ ├── get-featured-threads.ts
│ │ ├── get-latest-threads.ts
│ │ ├── get-thread.ts
│ │ └── update-thread.ts
│ └── shared/
│ ├── constants.ts
│ ├── payment-tokens.ts
│ └── utils.ts
├── public/
│ └── 3534416bbfdcc9be-s.p.woff2
├── stores/
│ └── auth-store.ts
├── styles/
│ └── rich-text-content.css
├── supabase/
│ ├── config.toml
│ └── migrations/
│ ├── 20250620100640_add_community_table.sql
│ ├── 20250620100910_add_thread_table.sql
│ ├── 20250623121606_add_author_column_at_community_threads.sql
│ ├── 20250623212650_add_thread_main_post_column.sql
│ ├── 20250624110308_add_posts_count_colum_to_threads.sql
│ ├── 20250626092327_add_community_name_column.sql
│ ├── 20250703173843_add_increment_replies_count_function.sql
│ ├── 20250703181530_add_members_count_to_communities_table.sql
│ ├── 20250709080338_add_featured_column_to_communities.sql
│ ├── 20250712121251_fix_column_community_threads_root_post.sql
│ ├── 20250712125526_add_featured_column_community_threads_table.sql
│ ├── 20250906053227_add_visibility_threads_communities.sql
│ ├── 20250906054147_remote_schema.sql
│ ├── 20250906193544_add_feed_column_to_communities.sql
│ └── 20250908194414_add_title_summary_thread_table.sql
├── types/
│ ├── common.ts
│ └── supabase.ts
└── .github/
└── copilot-instructions.md
