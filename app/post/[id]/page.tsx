"use client";

import { Share, Bookmark, Flag, Reply, Zap, Heart, Link as LinkIcon, MoreHorizontal, ChevronDown, ChevronUp, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { use } from "react";

export default function PostPage({ params }: { params: Promise<{ id: string }> }) {
  use(params);

  return (
    <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-10 flex flex-col lg:flex-row gap-10">
      {/* LEFT: Thread Content */}
      <div className="flex-1 min-w-0" id="thread-main">
        <article className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <header className="mb-10">
            <h1 className="text-4xl font-extrabold text-slate-900 leading-[1.1] mb-4 tracking-tight">
              Can Ethereum Distribution System reduce disk space usage & enable object passing?
            </h1>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-slate-50 text-slate-500 border-slate-200 px-3 py-1 text-xs uppercase font-bold tracking-wider">
                Execution Layer Research
              </Badge>
              <span className="text-xs text-slate-400 font-mono">#protocol-spec</span>
            </div>
          </header>

          {/* Original Post */}
          <section className="flex gap-6 mb-16 relative group" id="post-1">
            <Avatar className="w-14 h-14 border-2 border-white shadow-md ring-1 ring-slate-100">
              <AvatarImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuCucPNG1DACIE1itJQLR_tUr7-L_qVsNXvdvIiQ4CF4OIOR8QwJ-yGLJlot0Eog1x5shRmlr9vklhr-Wsn2MP2QgHUcJudr-jZwi1OJfi3nY2YHryQrDitSJfkapVZoIuZIvuvkl4q_m82-D9_c_4of373KihA46nU1uISkWkedl6AZJHDChWihtR8z84sRLRfTMoq_gY8b6XRloeTaoy1f99pw7B3BlJt-ziLiJEpz5zrsxq604IR-I-qCYC3NKD810bM92f0J6v0" />
              <AvatarFallback>PS</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="font-black text-slate-900 text-lg">peersky</span>
                  <Badge className="bg-blue-500 text-white border-none text-[10px] h-4 px-1 font-bold">CORE</Badge>
                </div>
                <div className="flex items-center gap-3 text-slate-400 text-xs font-medium">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Oct 2024</span>
                </div>
              </div>
              <div className="prose prose-slate max-w-none text-slate-700 space-y-5 leading-relaxed text-lg">
                <p className="text-lg">I&apos;m looking for a developer community feedback for Ethereum Distribution System project: a generalized, semver enabled fully-on chain distribution system.</p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 flex items-center gap-4 group/card hover:bg-slate-100 transition-colors cursor-pointer capitalize">
                  <div className="w-12 h-12 bg-white rounded border border-slate-200 flex items-center justify-center shadow-sm">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-cblWOAvAGGDsSrDgZCosV7Hrm5AgEi9a6wrjwga2uZopi9MlEhhBlBL3j4e1BbDxoMzAwEh5_fX6SODoNj2-qlAPC7TwCtmMNF_5yzcya9xNdZSI30gEHw4zDFhEXQRbVfztY5n8HCCtqxFfBzhXk1CKyMYYqoP9b5GBeq1WPFw_8xE_On2oum4KhNqxzris1Mzxz_a7uYTGwuLFKrQyXCeOfkd-qt6rAr6C0WJLwMU-5W-4_kXdlNwmBkmmdA33bCd5b1Nw22M" className="w-8 h-8 rounded" alt="Project Logo" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-mono text-slate-400 mb-1">github.com</p>
                    <h4 className="font-bold text-slate-900 truncate group-hover/card:text-blue-600">Ethereum Distribution System (EDS)</h4>
                  </div>
                </div>
                <p>TLDR: Stateless chunks of code for protocol migrations.</p>
              </div>
              
              <div className="mt-8 flex items-center justify-between border-t border-slate-50 pt-6 opacity-60 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-6">
                  <button className="text-slate-400 hover:text-red-500 transition-colors"><Heart className="w-5 h-5" /></button>
                  <button className="text-slate-400 hover:text-blue-500 transition-colors"><LinkIcon className="w-5 h-5" /></button>
                  <button className="text-slate-400 hover:text-slate-600 transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
                </div>
                <Button variant="ghost" className="text-blue-600 h-9 font-bold hover:bg-blue-50">
                  <Reply className="w-4 h-4 mr-2" /> Reply
                </Button>
              </div>
            </div>
          </section>

          {/* Stats Divider */}
          <div className="flex items-center gap-8 py-6 my-10 border-y border-dashed border-slate-100 text-sm text-slate-400">
            <div><span className="block text-blue-600 font-black text-2xl leading-none">238</span> views</div>
            <div><span className="block text-blue-600 font-black text-2xl leading-none">3</span> links</div>
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
              ))}
            </div>
          </div>

          <div className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 my-16">12 days later</div>

          {/* Reply Post */}
          <section className="flex gap-6 mb-16" id="post-2">
            <Avatar className="w-14 h-14 border border-slate-100">
              <AvatarFallback className="bg-blue-50 text-blue-600 font-black">DT</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <span className="font-black text-slate-900 text-lg">defitricks</span>
                <span className="text-slate-400 text-xs font-medium uppercase">Oct 2024</span>
              </div>
              <div className="prose prose-slate max-w-none text-slate-700">
                <blockquote className="bg-slate-50 border-l-4 border-orange-400 p-5 rounded-r-lg m-0 mb-6 italic text-slate-600 text-base">
                  Can bytecode size on Ethereum become a problem in foreseeable future?
                </blockquote>
                <p className="text-lg">Yes, it&apos;s a major concern for state pruning. EDS is a valid proposal for mitigating this.</p>
              </div>
              <div className="mt-8 flex justify-end">
                <Button variant="ghost" className="text-blue-600 h-9 font-bold hover:bg-blue-50">
                  <Reply className="w-4 h-4 mr-2" /> Reply
                </Button>
              </div>
            </div>
          </section>
        </article>

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center gap-3 mt-12 bg-slate-50 p-6 rounded-xl border border-slate-200">
          <Button variant="outline" className="bg-white hover:bg-slate-100 border-slate-200 font-bold uppercase text-[10px] tracking-widest h-10 px-6"><Share className="w-3.5 h-3.5 mr-2" /> Share</Button>
          <Button variant="outline" className="bg-white hover:bg-slate-100 border-slate-200 font-bold uppercase text-[10px] tracking-widest h-10 px-6"><Bookmark className="w-3.5 h-3.5 mr-2" /> Bookmark</Button>
          <Button variant="outline" className="bg-white hover:bg-slate-100 border-slate-200 font-bold uppercase text-[10px] tracking-widest h-10 px-6"><Flag className="w-3.5 h-3.5 mr-2" /> Flag</Button>
          <Button className="bg-blue-600 text-white hover:bg-blue-700 font-bold uppercase text-[10px] tracking-[0.15em] h-10 px-10 ml-auto shadow-lg shadow-blue-500/20"><Reply className="w-3.5 h-3.5 mr-2" /> Reply</Button>
        </div>
      </div>

      {/* RIGHT: Sidebar Timeline */}
      <aside className="w-full lg:w-56 hidden lg:block">
        <div className="sticky top-28 space-y-8">
          <div className="border-l-2 border-slate-100 pl-6 py-4 relative">
            <div className="absolute left-[-5px] top-6 w-2 h-2 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
            <div className="mb-12">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Timeline Navigation</span>
              <div className="space-y-1">
                <span className="block text-4xl font-black text-blue-600 leading-none">1 / 3</span>
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Oct 2024</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 mt-20">
              <Button size="icon" variant="ghost" className="bg-slate-100 hover:bg-slate-200 h-12 w-12"><ChevronUp className="w-5 h-5" /></Button>
              <Button size="icon" variant="ghost" className="bg-slate-100 hover:bg-slate-200 h-12 w-12"><ChevronDown className="w-5 h-5" /></Button>
              <Button size="icon" variant="ghost" className="bg-slate-900 text-white hover:bg-black h-12 w-12 mt-4"><Bell className="w-5 h-5" /></Button>
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}
