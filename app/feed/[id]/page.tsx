"use client";

import { useEffect, useState } from "react";
import { ChevronRight, MessageSquare, Pin, Plus, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ForumService } from "@/lib/services/forum";

interface FeedTopic {
  id: string
  title: string
  slug: string
  author_address: string
  created_at: string
  replies_count?: number
  is_pinned?: boolean
}

interface Feed {
  name: string
  description?: string
  topics?: FeedTopic[]
  root_categories?: { name: string }
}

export default function FeedPage({ params }: { params: { id: string } }) {
  const { id: feedId } = params;
  const [feed, setFeed] = useState<Feed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadFeed() {
      try {
        const data = await ForumService.getFeed(feedId);
        setFeed(data);
      } catch (err) {
        console.error("Failed to load feed:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadFeed();
  }, [feedId]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (error || !feed) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-slate-200 mx-auto mb-4" />
        <h2 className="text-2xl font-black text-slate-900 mb-2">Feed Not Found</h2>
        <p className="text-slate-500 mb-8">This sub-category might have been removed or the ID is incorrect.</p>
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50">
      {/* Feed Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-2 text-[10px] text-slate-400 mb-4 uppercase font-black tracking-[0.2em]">
            <Link href="/" className="hover:text-blue-600 transition-colors">{feed.root_categories?.name}</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-blue-600">{feed.name}</span>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-2">{feed.name}</h1>
              <p className="text-slate-500 text-lg font-medium max-w-2xl">{feed.description || "Community discussion and research logs."}</p>
            </div>
            <Button className="bg-blue-600 text-white shadow-xl shadow-blue-600/20 font-black uppercase text-xs tracking-widest h-14 px-10 rounded-xl hover:bg-blue-700 transition-all hover:-translate-y-0.5">
              <Plus className="w-4 h-4 mr-2" /> Start Topic
            </Button>
          </div>
        </div>
      </div>

      {/* Topics Table */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50">
          <Table>
            <TableHeader className="bg-slate-50/50 border-b border-slate-100">
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-8 py-5 text-[10px] uppercase font-black tracking-widest text-slate-400">Discussion Subject</TableHead>
                <TableHead className="px-8 py-5 text-center w-32 text-[10px] uppercase font-black tracking-widest text-slate-400">Replies</TableHead>
                <TableHead className="px-8 py-5 w-56 text-right text-[10px] uppercase font-black tracking-widest text-slate-400">Latest Signature</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-slate-50">
              {(feed.topics?.length ?? 0) > 0 ? (
                feed.topics!.map((topic: FeedTopic) => (
                  <TableRow key={topic.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer border-slate-50">
                    <TableCell className="px-8 py-8">
                      <div className="flex gap-4 items-start">
                        {topic.is_pinned ? (
                          <Pin className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                        ) : (
                          <MessageSquare className="w-5 h-5 text-slate-200 group-hover:text-blue-500 mt-1 flex-shrink-0 transition-colors" />
                        )}
                        <div>
                          <Link href={`/post/${topic.slug}`} className="font-black text-slate-900 text-xl group-hover:text-blue-600 transition-colors block mb-1 tracking-tight">
                            {topic.title}
                          </Link>
                          <div className="flex items-center gap-2">
                             <code className="text-[10px] text-slate-400 font-mono bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                              {topic.author_address.slice(0, 6)}...{topic.author_address.slice(-4)}
                            </code>
                            <span className="text-[10px] text-slate-300 font-black uppercase tracking-widest">
                              {new Date(topic.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="px-8 py-8 text-center">
                      <span className="font-black text-slate-800 text-xl">{topic.replies_count || 0}</span>
                    </TableCell>
                    <TableCell className="px-8 py-8 text-right">
                      <span className="text-[10px] text-slate-900 font-black uppercase tracking-widest block">Active Recently</span>
                      <span className="text-[10px] text-slate-400 font-mono italic">sig_alpha_v1</span>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-40">
                      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
                        <MessageSquare className="w-8 h-8 text-slate-400" />
                      </div>
                      <div>
                        <p className="font-black text-slate-900 uppercase tracking-widest text-sm">Silence in the Commons</p>
                        <p className="text-slate-500 text-sm font-medium">No topics have been indexed for this feed yet.</p>
                      </div>
                      <Button variant="outline" className="mt-4 font-bold rounded-xl border-slate-200">
                        Check Lens Status
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-12 flex justify-center">
          <Badge className="bg-slate-900 text-white font-black text-[10px] px-4 py-2 rounded-full tracking-widest border-none">
            SYNCING WITH LENS PROTOCOL V3
          </Badge>
        </div>
      </main>
    </div>
  );
}
