import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Gitpod — Always Ready to Code",
  description: "Spin up fresh, automated dev environments for each task in the cloud.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#FAF9F5] text-gray-900 min-h-screen flex flex-col justify-between font-sans antialiased selection:bg-amber-500 selection:text-white">
        
        {/* HEADER */}
        <header className="w-full bg-[#FAF9F5]/80 backdrop-blur-xl border-b border-gray-200/60 sticky top-0 z-50 transition-all">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-4 flex items-center justify-between">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group cursor-pointer">
              <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
                <img src="/icons/frame.svg" alt="Gitpod Logo" className="h-5 w-auto filter brightness-0 invert" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900 group-hover:text-amber-600 transition-colors">
                Gitpod
              </span>
            </Link>

            {/* Navigation Menu */}
            <nav className="hidden md:block">
              <ul className="flex items-center gap-8 text-sm font-medium text-gray-600">
                <li className="hover:text-black transition-colors cursor-pointer">Features</li>
                <li className="hover:text-black transition-colors cursor-pointer">Pricing</li>
                <li className="hover:text-black transition-colors cursor-pointer">Blog</li>
                <li className="hover:text-black transition-colors cursor-pointer">Docs</li>
                <li className="hover:text-black transition-colors cursor-pointer">Changelog</li>
                <li className="hover:text-black transition-colors cursor-pointer flex items-center gap-2">
                  We're hiring
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                </li>
              </ul>
            </nav>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3">
              <button className="hidden sm:inline-block text-sm font-semibold text-gray-700 hover:text-black px-4 py-2 transition-colors">
                Dashboard
              </button>
              <button className="bg-gray-900 hover:bg-black text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md">
                Login
              </button>
            </div>

          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-grow">{children}</main>

        {/* FOOTER */}
        <footer className="w-full bg-[#F2F1EC] border-t border-gray-200/80 pt-16 pb-12 mt-20">
          <div className="max-w-7xl mx-auto px-6 sm:px-10">
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-sm">
              <div>
                <h4 className="font-bold text-gray-900 mb-4 tracking-wider uppercase text-xs">Gitpod</h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="hover:text-black transition-colors cursor-pointer">Home</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Features</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Pricing</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Changelog</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Self-Hosted</li>
                  <li className="hover:text-black transition-colors cursor-pointer flex items-center gap-2">
                    Status
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-4 tracking-wider uppercase text-xs">Developer</h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="hover:text-black transition-colors cursor-pointer">Getting started</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Screencasts</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Blog</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Documentation</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Community</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-4 tracking-wider uppercase text-xs">Company</h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="hover:text-black transition-colors cursor-pointer">About</li>
                  <li className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5">
                    Careers
                    <span className="px-2 py-0.5 text-[10px] bg-amber-200 text-amber-900 font-bold rounded-full">Hiring</span>
                  </li>
                  <li className="hover:text-black transition-colors cursor-pointer">Contact</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Media Kit</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-4 tracking-wider uppercase text-xs">Legal</h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="hover:text-black transition-colors cursor-pointer">Imprint</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Terms of Service</li>
                  <li className="hover:text-black transition-colors cursor-pointer">Privacy Policy</li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-300/60 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-amber-500 rounded flex items-center justify-center">
                  <img src="/icons/frame.svg" alt="Gitpod Icon" className="h-3 w-auto filter brightness-0 invert" />
                </div>
                <span>Copyright © 2026 Gitpod. All rights reserved.</span>
              </div>
            </div>

          </div>
        </footer>

      </body>
    </html>
  );
}