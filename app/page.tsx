"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  ChevronRight, 
  MessageSquare, 
  ShieldCheck, 
  Globe, 
  AlertCircle,
  Loader2,
  Lock,
  Plus,
  Users2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ForumService } from "@/lib/services/forum";

export default function LandingPage() {
  const [hierarchy, setHierarchy] = useState<{ id: string, name: string, description: string, is_gated?: boolean, sub_categories: { id: string, name: string, lens_feed_address?: string, lens_group_address?: string, topics_count?: number }[] }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await ForumService.getForumHierarchy();
        setHierarchy(data || []);
      } catch (err) {
        console.error("Failed to load forum data:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-slate-500 font-medium tracking-tight">Initializing Society Protocol...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <Badge className="mb-4 bg-blue-50 text-blue-600 border-blue-100 font-bold px-3 py-1 hover:bg-blue-50">
            Powered by Lens Protocol V3
          </Badge>
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight sm:text-6xl mb-6">
            The Sovereign Commons
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Permanent, high-signal research for the Ethereum ecosystem.
            Discussion that lives on-chain, forever.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 h-14 px-10 font-black text-lg shadow-lg shadow-blue-500/20">
              Enter Forum
            </Button>
            <Button variant="outline" className="h-14 px-10 font-bold text-lg border-slate-200">
              Protocol Specs
            </Button>
          </div>
        </div>
      </section>

      {/* Main Forum Content */}
      <main className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        
        {error && (
          <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl flex items-start gap-4 shadow-sm">
            <AlertCircle className="w-6 h-6 text-amber-600 mt-0.5" />
            <div>
              <p className="text-amber-900 font-black uppercase text-xs tracking-widest mb-1">Preview Mode (No Database)</p>
              <p className="text-amber-700 text-sm font-medium">
                To see your live data from <code className="bg-amber-100 px-1 rounded">seed.sql</code>, please configure your Supabase keys in <code className="bg-amber-100 px-1 rounded">.env.local</code>.
              </p>
            </div>
          </div>
        )}

        {/* Categories From Database */}
        {hierarchy.length > 0 ? (
          hierarchy.map((category) => (
            <section key={category.id} className="space-y-4">
              <div className={`flex items-center justify-between px-6 py-4 rounded-xl border shadow-sm ${
                category.is_gated ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-black text-xl uppercase tracking-tighter">{category.name}</h2>
                      {category.is_gated && (
                        <Badge className="bg-amber-500 text-slate-900 hover:bg-amber-500 font-black text-[9px] h-4 px-1.5 border-none">
                          <Lock className="w-2.5 h-2.5 mr-1" /> GATED
                        </Badge>
                      )}
                    </div>
                    <p className={category.is_gated ? "text-slate-400 text-sm font-medium" : "text-slate-500 text-sm font-medium"}>
                      {category.description}
                    </p>
                  </div>
                </div>
                <ChevronRight className={category.is_gated ? "w-5 h-5 text-slate-700" : "w-5 h-5 text-slate-200"} />
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <Table>
                  <TableHeader className="bg-slate-50/50 border-b border-slate-100">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Community Feed</TableHead>
                      <TableHead className="px-6 py-4 text-center w-32 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Topics</TableHead>
                      <TableHead className="px-6 py-4 w-72 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Lens Verification</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {category.sub_categories?.map((sub: { id: string, name: string, lens_feed_address?: string, lens_group_address?: string, topics_count?: number }) => (
                      <TableRow key={sub.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer border-slate-50">
                        <TableCell className="px-6 py-6">
                          <Link href={`/feed/${sub.id}`} className="flex items-center gap-4">
                            <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                              {category.is_gated ? (
                                <ShieldCheck className="w-5 h-5 text-amber-500" />
                              ) : sub.lens_group_address ? (
                                <Users2 className="w-5 h-5 text-indigo-500" />
                              ) : (
                                <MessageSquare className="w-5 h-5 text-slate-400 group-hover:text-blue-500" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-black text-slate-900 group-hover:text-blue-600 block transition-colors tracking-tight text-lg">{sub.name}</span>
                                {sub.lens_group_address && (
                                  <Badge className="bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-50 text-[8px] h-3.5 px-1 font-black">GROUP</Badge>
                                )}
                              </div>
                              <span className="text-xs text-slate-400 font-medium">
                                {sub.lens_group_address ? "Sovereign embassy with local moderators" : "Community discussion and research"}
                              </span>
                            </div>
                          </Link>
                        </TableCell>
                        <TableCell className="px-6 py-6 text-center">
                          <span className="font-black text-slate-800 text-lg">{sub.topics_count || 0}</span>
                        </TableCell>
                        <TableCell className="px-6 py-6 text-right">
                          <div className="flex flex-col items-end">
                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">
                              {sub.lens_group_address ? "Lens Group ID" : "Lens Feed ID"}
                            </span>
                            <code className="text-[10px] bg-slate-100 px-2 py-1.5 rounded-md text-slate-500 font-mono ring-1 ring-slate-200/50">
                              {sub.lens_group_address || sub.lens_feed_address}
                            </code>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {(!category.sub_categories || category.sub_categories.length === 0) && (
                      <TableRow>
                        <TableCell colSpan={3} className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center gap-2 opacity-30">
                            <Globe className="w-8 h-8 text-slate-400" />
                            <p className="text-slate-500 font-bold italic">No active feeds in this section</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </section>
          ))
        ) : !error && (
          <div className="text-center py-24 bg-white border border-dashed border-slate-200 rounded-3xl">
            <div className="flex flex-col items-center max-w-sm mx-auto">
              <Plus className="w-12 h-12 text-slate-200 mb-4" />
              <h3 className="text-2xl font-black text-slate-400 tracking-tight mb-2">Build Your Society</h3>
              <p className="text-slate-400 font-medium mb-8 text-sm">
                Your forum layout is ready. Run your seed script to see these sections come to life.
              </p>
              <Button variant="outline" className="font-bold">Database Management</Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
