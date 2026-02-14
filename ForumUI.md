<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Society Protocol Forum</title>
<!-- Tailwind CSS v3 CDN -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Google Fonts: Inter -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<!-- Lucide Icons script -->
<script src="https://unpkg.com/lucide@latest"></script>
<style data-purpose="typography">
    body {
      font-family: 'Inter', sans-serif;
      background-color: #f8fafc;
      color: #334155;
    }
  </style>
<style data-purpose="custom-layout">
    /* Custom scrollbar for a cleaner look */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #f1f1f1;
    }
    ::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #94a3b8;
    }
    .technical-section-glow {
      box-shadow: 0 0 20px rgba(79, 70, 229, 0.1);
    }
    .padlock-glow {
      filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.6));
    }
  </style>
</head>
<body class="min-h-screen">
<!-- BEGIN: MainHeader -->
<header class="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md" data-purpose="navigation">
<div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
<!-- Left: Wordmark -->
<div class="flex items-center gap-2 cursor-pointer" data-purpose="logo">
<div class="w-8 h-8 bg-black rounded flex items-center justify-center">
<i class="text-white w-5 h-5" data-lucide="shield"></i>
</div>
<span class="font-bold text-lg tracking-tight text-slate-900 uppercase">Society Protocol</span>
</div>
<!-- Center: Search -->
<div class="hidden md:flex flex-1 max-w-md mx-8">
<div class="relative w-full">
<i class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" data-lucide="search"></i>
<input class="w-full bg-slate-100 border-none rounded-md py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-slate-200" placeholder="Search forum..." type="text"/>
</div>
</div>
<!-- Right: Wallet Button -->
<div class="flex items-center gap-4">
<button class="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-slate-50 shadow hover:bg-slate-900/90 h-9 px-4 py-2">
          Connect Wallet
        </button>
</div>
</div>
</header>
<!-- END: MainHeader -->
<!-- BEGIN: MainContent -->
<main class="max-w-7xl mx-auto px-4 py-8">
<!-- BEGIN: ForumList -->
<div class="space-y-8">
<!-- Root Category: General Discussion -->
<section data-purpose="root-category-general">
<div class="flex items-center justify-between border-l-4 border-blue-500 bg-slate-100 px-4 py-2 mb-2">
<h2 class="font-bold text-sm uppercase text-slate-700">General Discussion</h2>
<i class="w-4 h-4 text-slate-400" data-lucide="chevron-down"></i>
</div>
<div class="bg-white border rounded-lg overflow-hidden">
<table class="w-full text-left text-sm table-fixed">
<thead class="bg-slate-50 text-slate-500 font-medium border-b">
<tr>
<th class="px-4 py-2 w-1/2">Subject</th>
<th class="px-4 py-2 text-center w-1/6 whitespace-nowrap">Replies</th>
<th class="px-4 py-2 text-center w-1/6">Views</th>
<th class="px-4 py-2 w-1/6">Last Post</th>
</tr>
</thead>
<tbody class="divide-y">
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3">
<i class="w-4 h-4 text-blue-500 mt-1" data-lucide="pin"></i>
<div>
<a class="text-blue-600 font-semibold hover:underline block" href="#">Beginners &amp; Help</a>
<span class="text-[10px] text-slate-400">(1 2 3 ... 5)</span>
</div>
</td>
<td class="px-4 py-4 text-center">45</td>
<td class="px-4 py-4 text-center">1,200</td>
<td class="px-4 py-4 text-xs">
<span class="block">Today at 10:24 AM</span>
<span class="text-slate-400">by</span> <a class="text-blue-500" href="#">Moderator A</a>
</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3">
<i class="w-4 h-4 text-slate-400 mt-1" data-lucide="message-square"></i>
<a class="text-blue-600 font-semibold hover:underline" href="#">4 Key Concepts – (Energy, Timeline, state, Actors, accounts, Lifeline, Death, etc...)</a>
</td>
<td class="px-4 py-4 text-center">892</td>
<td class="px-4 py-4 text-center">24,500</td>
<td class="px-4 py-4 text-xs">
<span class="block">Yesterday at 08:15 PM</span>
<span class="text-slate-400">by</span> <a class="text-blue-500" href="#">CoreMember</a>
</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3">
<i class="w-4 h-4 text-slate-400 mt-1" data-lucide="message-square"></i>
<div>
<a class="text-blue-600 font-semibold hover:underline block" href="#">Web3 Outpost – (Outpost, Badges, SPEC)</a>
<span class="text-[10px] text-slate-400">(1 2 3 ... 5)</span>
</div>
</td>
<td class="px-4 py-4 text-center">214</td>
<td class="px-4 py-4 text-center">8,500</td>
<td class="px-4 py-4 text-xs">
<span class="block">Yesterday at 11:42 PM</span>
<span class="text-slate-400">by</span> <a class="text-blue-500" href="#">CoreMember</a>
</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3">
<i class="w-4 h-4 text-slate-400 mt-1" data-lucide="gavel"></i>
<div>
<a class="text-blue-600 font-semibold hover:underline block" href="#">DAO Governance</a>
<span class="text-[10px] text-slate-400">(1 2 3 ... 5)</span>
</div>
</td>
<td class="px-4 py-4 text-center">56</td>
<td class="px-4 py-4 text-center">4,231</td>
<td class="px-4 py-4 text-xs">
<span class="block">Aug 12, 2023</span>
<span class="text-slate-400">by</span> <a class="text-blue-500" href="#">Moderator B</a>
</td>
</tr>
</tbody>
</table>
</div>
</section>

<!-- Root Category: Partner Communities -->
<section data-purpose="root-category-partners">
<div class="flex items-center justify-between border-l-4 border-emerald-500 bg-slate-100 px-4 py-2 mb-2">
<h2 class="font-bold text-sm uppercase text-slate-700">Partner Communities</h2>
<i class="w-4 h-4 text-slate-400" data-lucide="chevron-down"></i>
</div>
<div class="bg-white border rounded-lg overflow-hidden">
<table class="w-full text-left text-sm table-fixed">
<thead class="bg-slate-50 text-slate-500 font-medium border-b">
<tr>
<th class="px-4 py-2 w-1/2">Subject</th>
<th class="px-4 py-2 text-center w-1/6 whitespace-nowrap">Replies</th>
<th class="px-4 py-2 text-center w-1/6">Views</th>
<th class="px-4 py-2 w-1/6">Last Post</th>
</tr>
</thead>
<tbody class="divide-y">
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3">
<i class="w-4 h-4 text-emerald-500 mt-1" data-lucide="users"></i>
<div>
<a class="text-blue-600 font-semibold hover:underline block" href="#">General Discussion</a>
<span class="text-[10px] text-slate-400">Discussion about Society Protocol partner communities</span>
</div>
</td>
<td class="px-4 py-4 text-center">12</td>
<td class="px-4 py-4 text-center">450</td>
<td class="px-4 py-4 text-xs">
<span class="block">Today at 11:15 AM</span>
<span class="text-slate-400">by</span> <a class="text-blue-500" href="#">PartnerRel</a>
</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3">
<i class="w-4 h-4 text-orange-500 mt-1" data-lucide="megaphone"></i>
<div>
<a class="text-blue-600 font-semibold hover:underline block" href="#">Announcements</a>
<span class="text-[10px] text-slate-400">Official partner news and updates</span>
</div>
</td>
<td class="px-4 py-4 text-center">5</td>
<td class="px-4 py-4 text-center">1,120</td>
<td class="px-4 py-4 text-xs">
<span class="block">Yesterday at 04:30 PM</span>
<span class="text-slate-400">by</span> <a class="text-blue-500" href="#">Admin</a>
</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3">
<i class="w-4 h-4 text-blue-500 mt-1" data-lucide="map"></i>
<div>
<a class="text-blue-600 font-semibold hover:underline block" href="#">Network States Communities</a>
<span class="text-[10px] text-slate-400">Discussion about current and upcoming network states</span>
</div>
</td>
<td class="px-4 py-4 text-center">89</td>
<td class="px-4 py-4 text-center">3,400</td>
<td class="px-4 py-4 text-xs">
<span class="block">Aug 14, 2023</span>
<span class="text-slate-400">by</span> <a class="text-blue-500" href="#">Networker</a>
</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3">
<i class="w-4 h-4 text-amber-500 mt-1" data-lucide="award"></i>
<div>
<a class="text-blue-600 font-semibold hover:underline block" href="#">Partner Badges &amp; SPEC</a>
<span class="text-[10px] text-slate-400">Partner Community Badges &amp; SPEC Distribution Plans</span>
</div>
</td>
<td class="px-4 py-4 text-center">34</td>
<td class="px-4 py-4 text-center">2,100</td>
<td class="px-4 py-4 text-xs">
<span class="block">Aug 12, 2023</span>
<span class="text-slate-400">by</span> <a class="text-blue-500" href="#">SPEC_Dev</a>
</td>
</tr>
</tbody>
</table>
</div>
</section>

<!-- Root Category: Functions (Value System) -->
<section data-purpose="root-category-functions">
<div class="flex items-center justify-between border-l-4 border-blue-500 bg-slate-100 px-4 py-2 mb-2">
<h2 class="font-bold text-sm uppercase text-slate-700">Functions (Value System)</h2>
<i class="w-4 h-4 text-slate-400" data-lucide="chevron-down"></i>
</div>
<div class="space-y-1">
<div class="grid grid-cols-1 md:grid-cols-2 gap-1">
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="trending-up"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Economic Game Theory</a></div>
<div class="text-[10px] text-slate-400 text-right">45 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="lightbulb"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Function Ideas</a></div>
<div class="text-[10px] text-slate-400 text-right">892 posts</div>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-1">
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="target"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Hunting</a></div>
<div class="text-[10px] text-slate-400 text-right">156 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="home"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Property</a></div>
<div class="text-[10px] text-slate-400 text-right">892 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="users-2"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Parenting</a></div>
<div class="text-[10px] text-slate-400 text-right">342 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="gavel"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Governance</a></div>
<div class="text-[10px] text-slate-400 text-right">892 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="layout-grid"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Organizations</a></div>
<div class="text-[10px] text-slate-400 text-right">156 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="filter"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Curation</a></div>
<div class="text-[10px] text-slate-400 text-right">156 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="sprout"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Farming</a></div>
<div class="text-[10px] text-slate-400 text-right">156 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="door-open"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Portal</a></div>
<div class="text-[10px] text-slate-400 text-right">892 posts</div>
</div>
<div class="bg-white border p-3 flex items-center justify-between hover:border-blue-200 transition-colors">
<div class="flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="message-square"></i><a class="text-blue-600 font-medium text-sm hover:underline" href="#">Communication</a></div>
<div class="text-[10px] text-slate-400 text-right">892 posts</div>
</div>
</div>
</div>
</section>

<!-- Root Category: Technical (Lens Gated & Encrypted) -->
<section class="technical-section-glow" data-purpose="root-category-technical">
<div class="flex items-center justify-between bg-[#1E1B4B] px-4 py-3 rounded-t-lg border-b border-indigo-500/30">
<div class="flex items-center gap-3">
<h2 class="font-bold text-sm uppercase text-white tracking-widest">Society Protocol Technical Section</h2>
<i class="w-4 h-4 text-amber-400 padlock-glow" data-lucide="lock"></i>
</div>
<i class="w-4 h-4 text-indigo-300" data-lucide="chevron-down"></i>
</div>
<div class="bg-[#1E1B4B] overflow-hidden rounded-b-lg shadow-xl">
<table class="w-full text-left text-sm table-fixed">
<thead class="bg-indigo-950/50 text-indigo-200 font-medium">
<tr>
<th class="px-4 py-3 w-1/2">Subject</th>
<th class="px-4 py-3 w-1/6">Dev Team</th>
<th class="px-4 py-3 text-center w-1/6">Activity</th>
<th class="px-4 py-3 w-1/6">Last Post</th>
</tr>
</thead>
<tbody class="divide-y divide-indigo-800/50">
<tr class="hover:bg-indigo-900/40 transition-colors">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-indigo-400 mt-1" data-lucide="cpu"></i><a class="text-white font-semibold hover:text-indigo-300" href="#">General Architecture Discussion</a></td>
<td class="px-4 py-4 text-indigo-300">Admin</td>
<td class="px-4 py-4 text-center text-white">1,200</td>
<td class="px-4 py-4 text-xs text-indigo-200">Today 10:24 AM</td>
</tr>
<tr class="hover:bg-indigo-900/40 transition-colors">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-indigo-400 mt-1" data-lucide="database"></i><a class="text-white font-semibold hover:text-indigo-300" href="#">State Machine (State Storage &amp; STF)</a></td>
<td class="px-4 py-4 text-indigo-300">Satoshi_Dev</td>
<td class="px-4 py-4 text-center text-white">24,500</td>
<td class="px-4 py-4 text-xs text-indigo-200">Yesterday 08:15 PM</td>
</tr>
<tr class="hover:bg-indigo-900/40 transition-colors">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-indigo-400 mt-1" data-lucide="component"></i><a class="text-white font-semibold hover:text-indigo-300" href="#">Architectural Objects</a></td>
<td class="px-4 py-4 text-indigo-300">Admin</td>
<td class="px-4 py-4 text-center text-white">450</td>
<td class="px-4 py-4 text-xs text-indigo-200">Aug 14, 2023</td>
</tr>
<tr class="hover:bg-indigo-900/40 transition-colors">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-indigo-400 mt-1" data-lucide="user-cog"></i><a class="text-white font-semibold hover:text-indigo-300" href="#">Account System</a></td>
<td class="px-4 py-4 text-indigo-300">Core_Dev</td>
<td class="px-4 py-4 text-center text-white">890</td>
<td class="px-4 py-4 text-xs text-indigo-200">Aug 13, 2023</td>
</tr>
<tr class="hover:bg-indigo-900/40 transition-colors">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-indigo-400 mt-1" data-lucide="shield-check"></i><a class="text-white font-semibold hover:text-indigo-300" href="#">Consensus (Proof of Hunt)</a></td>
<td class="px-4 py-4 text-indigo-300">User99</td>
<td class="px-4 py-4 text-center text-white">3,420</td>
<td class="px-4 py-4 text-xs text-indigo-200">Oct 23, 2023</td>
</tr>
<tr class="hover:bg-indigo-900/40 transition-colors">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-indigo-400 mt-1" data-lucide="lock"></i><a class="text-white font-semibold hover:text-indigo-300" href="#">Security</a></td>
<td class="px-4 py-4 text-indigo-300">WhiteHat</td>
<td class="px-4 py-4 text-center text-white">670</td>
<td class="px-4 py-4 text-xs text-indigo-200">Aug 12, 2023</td>
</tr>
<tr class="hover:bg-indigo-900/40 transition-colors">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-indigo-400 mt-1" data-lucide="key"></i><a class="text-white font-semibold hover:text-indigo-300" href="#">Cryptography</a></td>
<td class="px-4 py-4 text-indigo-300">Satoshi_Dev</td>
<td class="px-4 py-4 text-center text-white">24,500</td>
<td class="px-4 py-4 text-xs text-indigo-200">Yesterday 08:15 PM</td>
</tr>
</tbody>
</table>
</div>
</section>

<!-- Root Category: Others -->
<section data-purpose="root-category-others">
<div class="flex items-center justify-between border-l-4 border-slate-400 bg-slate-100 px-4 py-2 mb-2">
<h2 class="font-bold text-sm uppercase text-slate-700">Others</h2>
<i class="w-4 h-4 text-slate-400" data-lucide="chevron-down"></i>
</div>
<div class="bg-white border rounded-lg overflow-hidden">
<table class="w-full text-left text-sm table-fixed">
<thead class="bg-slate-50 text-slate-500 font-medium border-b">
<tr>
<th class="px-4 py-2 w-1/2">Subject</th>
<th class="px-4 py-2 text-center w-1/6 whitespace-nowrap">Replies</th>
<th class="px-4 py-2 text-center w-1/6">Views</th>
<th class="px-4 py-2 w-1/6">Last Post</th>
</tr>
</thead>
<tbody class="divide-y">
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-slate-400 mt-1" data-lucide="message-circle"></i><div><a class="text-blue-600 font-semibold hover:underline block" href="#">Meta-discussion</a><span class="text-[10px] text-slate-400">Discussion about the Society Protocol Forum itself</span></div></td>
<td class="px-4 py-4 text-center">15</td><td class="px-4 py-4 text-center">890</td><td class="px-4 py-4 text-xs">Today at 12:00 PM</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-slate-400 mt-1" data-lucide="landmark"></i><div><a class="text-blue-600 font-semibold hover:underline block" href="#">Politics &amp; Society</a><span class="text-[10px] text-slate-400">Impacts on society</span></div></td>
<td class="px-4 py-4 text-center">142</td><td class="px-4 py-4 text-center">5,600</td><td class="px-4 py-4 text-xs">Yesterday at 09:15 PM</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-slate-400 mt-1" data-lucide="coins"></i><div><a class="text-blue-600 font-semibold hover:underline block" href="#">Economics</a><span class="text-[10px] text-slate-400">Economic models</span></div></td>
<td class="px-4 py-4 text-center">67</td><td class="px-4 py-4 text-center">2,300</td><td class="px-4 py-4 text-xs">Aug 14, 2023</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-slate-400 mt-1" data-lucide="cpu"></i><div><a class="text-blue-600 font-semibold hover:underline block" href="#">Cryptocurrencies &amp; Web3</a><span class="text-[10px] text-slate-400">Broader landscape</span></div></td>
<td class="px-4 py-4 text-center">234</td><td class="px-4 py-4 text-center">12,400</td><td class="px-4 py-4 text-xs">Aug 13, 2023</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-start gap-3"><i class="w-4 h-4 text-slate-400 mt-1" data-lucide="coffee"></i><div><a class="text-blue-600 font-semibold hover:underline block" href="#">Off-topic</a><span class="text-[10px] text-slate-400">Anything unrelated</span></div></td>
<td class="px-4 py-4 text-center">567</td><td class="px-4 py-4 text-center">45,000</td><td class="px-4 py-4 text-xs">Today at 02:45 PM</td>
</tr>
</tbody>
</table>
</div>
</section>

<!-- Section: Local -->
<section data-purpose="category-local">
<div class="flex items-center justify-between border-l-4 border-blue-500 bg-slate-100 px-4 py-2 mb-2">
<h2 class="font-bold text-sm uppercase text-slate-700">Local</h2>
<i class="w-4 h-4 text-slate-400" data-lucide="chevron-down"></i>
</div>
<div class="bg-white border rounded-lg overflow-hidden">
<table class="w-full text-left text-sm table-fixed">
<thead class="bg-slate-50 text-slate-500 font-medium border-b">
<tr>
<th class="px-4 py-2 w-1/2">Language</th>
<th class="px-4 py-2 w-[15%]">Admin</th>
<th class="px-4 py-2 text-center w-[10%]">Replies</th>
<th class="px-4 py-2 text-center w-[10%]">Views</th>
<th class="px-4 py-2 w-[15%]">Last Post</th>
</tr>
</thead>
<tbody class="divide-y">
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="globe"></i><a class="text-blue-600 font-semibold hover:underline" href="#">العربية (Arabic)</a></td>
<td class="px-4 py-4"><a class="text-blue-500" href="#">Satoshi_Dev</a></td>
<td class="px-4 py-4 text-center">892</td><td class="px-4 py-4 text-center">24,500</td><td class="px-4 py-4 text-xs">Yesterday at 08:15 PM</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="globe"></i><a class="text-blue-600 font-semibold hover:underline" href="#">Español (Spanish)</a></td>
<td class="px-4 py-4"><a class="text-blue-500" href="#">Satoshi_Dev</a></td>
<td class="px-4 py-4 text-center">892</td><td class="px-4 py-4 text-center">24,500</td><td class="px-4 py-4 text-xs">Yesterday at 08:15 PM</td>
</tr>
<tr class="hover:bg-slate-50">
<td class="px-4 py-4 flex items-center gap-3"><i class="w-4 h-4 text-slate-400" data-lucide="globe"></i><a class="text-blue-600 font-semibold hover:underline" href="#">中文 (Chinese)</a></td>
<td class="px-4 py-4"><a class="text-blue-500" href="#">Satoshi_Dev</a></td>
<td class="px-4 py-4 text-center">892</td><td class="px-4 py-4 text-center">24,500</td><td class="px-4 py-4 text-xs">Yesterday at 08:15 PM</td>
</tr>
</tbody>
</table>
</div>
</section>
</div>
<!-- END: ForumList -->
</main>
<!-- END: MainContent -->
<!-- BEGIN: Footer -->
<footer class="border-t bg-white mt-12 py-8" data-purpose="footer">
<div class="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
<p>© 2023 Society Protocol. Powered by Lens Protocol.</p>
<div class="flex justify-center gap-4 mt-4">
<a class="hover:text-slate-900" href="#">Privacy Policy</a>
<a class="hover:text-slate-900" href="#">Terms of Service</a>
<a class="hover:text-slate-900" href="#">FAQ</a>
</div>
</div>
</footer>
<!-- END: Footer -->
<script data-purpose="lucide-initialization">
    /* Initialize icons */
    lucide.createIcons();
  </script>
</body></html>
