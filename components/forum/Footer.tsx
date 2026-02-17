import Link from "next/link";
import { Github, Twitter, Info } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white py-12 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Footer Section 1 */}
        <div>
          <h3 className="text-xl font-bold mb-4">Society Protocol</h3>
          <p className="text-gray-400 text-sm max-w-sm mb-6 leading-relaxed">
            A sovereign web3 forum powered by Lens Protocol. Civilization-level discussion for the decentralized world.
          </p>
          <Link href="/docs" className="text-xs text-gray-500 hover:text-white transition-colors">
            Read Before Posting
          </Link>
        </div>

        {/* Footer Section 2 */}
        <div>
          <h3 className="text-xl font-bold mb-4">Community</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link href="https://lens.xyz" className="hover:text-white transition-colors">Lens Ecosystem</Link>
            </li>
            <li>
              <Link href="https://ethereum.org" className="hover:text-white transition-colors">Ethereum Research</Link>
            </li>
          </ul>
          <div className="mt-10 flex gap-4 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
            <Link href="https://github.com/society-protocol" className="w-5 h-5 block">
              <Github className="w-5 h-5" />
            </Link>
            <Link href="https://twitter.com/societyprotocol" className="w-5 h-5 block">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="/about" className="w-5 h-5 block">
              <Info className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
