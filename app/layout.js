import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "My App",
  description: "Next.js da Layout ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="text-center bg-gray-300  p-10">

          <ul className="flex gap-20 ">
            <li>Features</li>
            <li>Pricing</li>
            <li>Blog</li>
            <li>Docs</li>
            <li>Changelog</li>
            <li>We're hiring</li>
            <button className="bg-black text-white px-5 py-1 rounded-lg ">Login</button>
          </ul>


        </header>


        <main>{children}</main>



        <footer className="text-center bg-gray-300  ">

          <ul className=" flex gap-20 m-8 text-black font-bold">
            <li>Gitpod</li>
            <li>Developer</li>
            <li>Company</li>
            <li>Legal</li>
          </ul>
                    <ul className=" flex gap-20 m-8 ">
            <li>Home</li>
            <li>Getting started</li>
            <li>About</li>
            <li>Imprint</li>
          </ul>
                    <ul className=" flex gap-20 m-8 ">
            <li>Features</li>
            <li>Screencasts</li>
            <li>Careers</li>
            <li>Terms of Service</li>
          </ul>
                    <ul className=" flex gap-20 m-8 ">
            <li>Pricing</li>
            <li>Blog</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
                    <ul className=" flex gap-20 m-8 ">
            <li>Changelog</li>
            <li>Documentation</li>
            <li>Media Kit</li>
          </ul>
                    <ul className=" flex gap-20 m-8 ">
            <li>Self-Hosted</li>
            <li>Report a bug</li>
          </ul>
                    <ul className=" flex gap-20 m-8 ">
            <li>Gitpod vs GitHub</li>
            <li>Community</li>
          </ul>
                    <ul className=" flex gap-20 m-8 ">
            <li>Status</li>
          </ul>

          

        </footer>


      </body>
    </html>
  );
}


