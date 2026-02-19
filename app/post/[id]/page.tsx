"use client";

import { useEffect, useState } from "react";
import { Reply, Zap, Heart, Link as LinkIcon, ChevronDown, ChevronUp, Bell, Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ForumService } from "@/lib/services/forum";

interface TopicReply {
  id: string
  author_address: string
  created_at: string
  content_preview?: string
}

interface Topic {
  id: string
  title: string
  summary?: string
  author_address: string
  created_at: string
  root_post_id: string
  replies?: TopicReply[]
  sub_categories?: {
    id: string
    name: string
    root_categories?: { name: string }
  }
}

export default function PostPage({ params }: { params: { id: string } }) {
  const { id: topicIdOrSlug } = params;
  const [topic, setTopic] = useState<Topic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadTopic() {
      try {
        const data = await ForumService.getTopic(topicIdOrSlug);
        setTopic(data);
      } catch (err) {
        console.error("Failed to load topic:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadTopic();
  }, [topicIdOrSlug]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (error || !topic) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-slate-200 mx-auto mb-4" />
        <h2 className="text-2xl font-black text-slate-900 mb-2">Research Paper Not Found</h2>
        <p className="text-slate-500 mb-8">This topic might have been pruned or the ID is incorrect.</p>
        <Link href="/">
          <Button variant="outline">Explore Commons</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50 min-h-screen pb-20">
      {/* Breadcrumbs / Header Overlay */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href={`/feed/${topic.sub_categories?.id}`} className="p-2 hover:bg-slate-50 rounded-lg group transition-colors">
              <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
            </Link>
            <div className="h-4 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase font-black tracking-widest">
              <span>{topic.sub_categories?.root_categories?.name}</span>
              <span className="text-slate-200">/</span>
              <span className="text-blue-600 leading-none">{topic.sub_categories?.name}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-[9px] border-slate-200 text-slate-500 bg-slate-50">
              ID: {topic.root_post_id.slice(0, 8)}...
            </Badge>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto w-full px-4 py-12 flex flex-col lg:flex-row gap-12">
        {/* LEFT: Thread Content */}
        <div className="flex-1 min-w-0 space-y-8">
          <header className="mb-12">
            <h1 className="text-5xl font-black text-slate-900 leading-[1.05] tracking-tighter mb-6">
              {topic.title}
            </h1>
            <div className="flex items-center gap-4">
              <Badge className="bg-blue-600 text-white border-none px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                Peer Verified
              </Badge>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-500" /> High Signal Discussion
              </div>
            </div>
          </header>

          {/* Original Post */}
          <section className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
            <div className="p-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 ring-4 ring-slate-50">
                    <AvatarFallback className="bg-blue-600 text-white font-black">
                      {topic.author_address.slice(2, 4).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <span className="font-black text-slate-900 text-lg block leading-tight">
                      {topic.author_address.slice(0, 10)}...
                    </span>
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Publication Owner</span>
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                  {new Date(topic.created_at).toLocaleDateString()}
                </div>
              </div>

              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-xl font-medium">
                {topic.summary || "This publication serves as a research log for the Society Protocol. Details are fetched directly from the Lens Protocol V3 API."}
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-slate-50 pt-8 mt-12">
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-slate-400 hover:text-red-500 font-black text-xs uppercase transition-colors">
                    <Heart className="w-5 h-5" /> 24
                  </button>
                  <button className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase transition-colors">
                    <LinkIcon className="w-5 h-5" /> Share
                  </button>
                </div>
                <Button className="bg-slate-900 text-white hover:bg-black rounded-xl px-8 font-black uppercase text-[10px] tracking-widest h-12">
                  <Reply className="w-4 h-4 mr-2" /> Contribute
                </Button>
              </div>
            </div>
          </section>

          {/* Replies Section */}
          <div className="space-y-6 mt-16">
            <div className="flex items-center gap-4 mb-8">
              <h3 className="font-black uppercase tracking-[0.2em] text-slate-400 text-[10px] shrink-0">Contributions</h3>
              <div className="h-px bg-slate-100 w-full"></div>
            </div>

            {(topic.replies?.length ?? 0) > 0 ? (
              (topic.replies ?? []).map((reply) => (
                <section key={reply.id} className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-slate-100 text-slate-400 font-bold text-xs">
                          {reply.author_address.slice(2, 4).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-black text-slate-900 text-sm">
                        {reply.author_address.slice(0, 8)}...
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-300 font-black uppercase tracking-widest">
                      {new Date(reply.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="text-slate-700 text-lg font-medium leading-relaxed">
                    {reply.content_preview || "Indexed contribution from Lens Protocol."}
                  </div>
                </section>
              ))
            ) : (
              <div className="py-20 text-center bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
                <p className="font-black text-slate-300 uppercase tracking-widest text-xs">No responses recorded yet</p>
                <p className="text-slate-400 text-sm mt-1">Be the first to respond on-chain.</p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Sidebar Timeline */}
        <aside className="w-full lg:w-64 hidden lg:block">
          <div className="sticky top-40 space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-6">Thread Pulse</span>
              <div className="flex items-end gap-2 mb-8">
                <span className="text-5xl font-black text-blue-600 leading-none">1</span>
                <span className="text-slate-300 font-black uppercase text-[10px] mb-1">of 1</span>
              </div>
              <div className="flex flex-col gap-3">
                <Button variant="outline" size="icon" className="w-full h-12 rounded-xl border-slate-100 hover:bg-slate-50"><ChevronUp className="w-5 h-5 text-slate-400" /></Button>
                <Button variant="outline" size="icon" className="w-full h-12 rounded-xl border-slate-100 hover:bg-slate-50"><ChevronDown className="w-5 h-5 text-slate-400" /></Button>
                <Button variant="default" className="w-full h-14 rounded-xl mt-4 bg-slate-900 font-black uppercase tracking-[0.2em] text-[10px]"><Bell className="w-5 h-5 mr-3" /> Track Topic</Button>
              </div>
            </div>

            <div className="bg-blue-600 p-8 rounded-2xl text-white shadow-xl shadow-blue-600/20">
              <h4 className="font-black text-sm uppercase tracking-widest mb-2">Protocol Note</h4>
              <p className="text-blue-100 text-xs font-medium leading-loose">
                This discussion is permanent. Your replies are cryptographically signed and stored on the decentralized social layer.
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
