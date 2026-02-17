import { ChevronRight, MessageSquare, Pin, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default async function FeedPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: feedId } = await params;

  return (
    <div>
      {/* Feed Header */}
      <div className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-2 uppercase font-bold tracking-widest">
            <Link href="/" className="hover:text-blue-600 transition-colors">General Discussion</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-blue-600">Beginners & Help</span>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Beginners & Help</h1>
              <p className="text-slate-500 mt-2 text-lg">Getting started with Society Protocol and the broader ecosystem.</p>
            </div>
            <Button className="bg-blue-600 text-white shadow-lg shadow-blue-500/20 font-bold hover:bg-blue-700 h-12 px-8 rounded-md">
              <Plus className="w-4 h-4 mr-2" /> New Topic
            </Button>
          </div>
        </div>
      </div>

      {/* Topics Table */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <Table>
            <TableHeader className="bg-slate-50 border-b">
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-6 py-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Topic</TableHead>
                <TableHead className="px-6 py-4 text-center w-24 text-[10px] uppercase font-black tracking-widest text-slate-400">Replies</TableHead>
                <TableHead className="px-6 py-4 text-center w-24 text-[10px] uppercase font-black tracking-widest text-slate-400">Views</TableHead>
                <TableHead className="px-6 py-4 w-48 text-right text-[10px] uppercase font-black tracking-widest text-slate-400">Activity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-slate-100">
              {/* Pinned Topic */}
              <TableRow className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                <TableCell className="px-6 py-6">
                  <div className="flex gap-4 items-start">
                    <Pin className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <Link href={`/post/welcome`} className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors block mb-1">
                        Welcome to the Forum! Read this first.
                      </Link>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-slate-100 text-[10px] text-slate-500 hover:bg-slate-200 border-none px-2 rounded-sm font-bold uppercase">
                          Announcements
                        </Badge>
                        <span className="text-xs text-slate-400">by <span className="text-slate-600 font-medium">Moderator A</span></span>
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-6 py-6 text-center font-bold text-slate-600">12</TableCell>
                <TableCell className="px-6 py-6 text-center text-slate-400">1.4k</TableCell>
                <TableCell className="px-6 py-6 text-right">
                  <span className="text-xs text-slate-900 font-bold">3h ago</span>
                </TableCell>
              </TableRow>

              {/* Regular Topics (Placeholders) */}
              {[1, 2, 3, 4, 5].map((i) => (
                <TableRow key={i} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                  <TableCell className="px-6 py-6">
                    <div className="flex gap-4 items-start pl-8">
                      <div>
                        <Link href={`/post/topic-${i}`} className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors block mb-1">
                          How do I bridge SPEC tokens to ZKsync? #{i}
                        </Link>
                        <div className="flex items-center gap-2">
                          <div className="flex -space-x-2">
                            <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white"></div>
                            <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-white"></div>
                          </div>
                          <span className="text-xs text-slate-500 italic">started by <span className="text-slate-700 font-medium not-italic">Researcher_{i}</span></span>
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-6 text-center font-bold text-slate-600">{i * 15}</TableCell>
                  <TableCell className="px-6 py-6 text-center text-slate-400">{i * 200}</TableCell>
                  <TableCell className="px-6 py-6 text-right">
                    <span className="block text-xs text-slate-900 font-black tracking-tight">{i * 10}m ago</span>
                    <span className="text-[10px] text-slate-400 font-medium">by CoreMember</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-12 flex justify-center">
          <Button variant="ghost" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all border border-transparent hover:border-slate-200 px-8">
            Load more topics
          </Button>
        </div>
      </main>
    </div>
  );
}
