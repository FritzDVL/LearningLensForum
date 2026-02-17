"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-lg tracking-tight uppercase"
          data-purpose="brand-logo"
        >
          <div className="w-8 h-8 bg-black flex items-center justify-center rounded-sm">
            <div className="w-4 h-4 border-2 border-white rotate-45"></div>
          </div>
          <span className="hidden sm:inline">Society Protocol</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative" data-purpose="global-search">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
            <Search className="w-4 h-4" />
          </span>
          <Input
            className="w-full pl-10 pr-4 py-1.5 bg-gray-100 border-none rounded-md text-sm focus:ring-2 focus:ring-blue-500"
            placeholder="Search forum..."
            type="text"
          />
        </div>

        {/* Wallet Connect */}
        <Button
          variant="default"
          className="bg-gray-900 text-white hover:bg-gray-800 rounded text-sm font-medium transition-colors"
        >
          Connect Wallet
        </Button>
      </div>
    </header>
  );
}
