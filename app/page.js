"use client";

import { useState } from "react";

export default function Home() {
  const [activeWorkspace, setActiveWorkspace] = useState(null);
  const [terminalLogs, setTerminalLogs] = useState([
    "✓ Ready to build workspace...",
  ]);
  const [gitUrl, setGitUrl] = useState("");

  const steps = [
    "check dependencies",
    "checkout branch",
    "view readme.txt",
    "install tools",
    "run build",
    "run test",
  ];

  const handleRunStep = (step) => {
    setTerminalLogs((prev) => [...prev, `$ executing: ${step}...`, `✓ ${step} completed successfully.`]);
  };

  const handleLaunchWorkspace = (lang) => {
    setActiveWorkspace(lang);
    setTimeout(() => {
      setActiveWorkspace(null);
      alert(`${lang} workspace is ready in the cloud!`);
    }, 2500);
  };

  return (
    <main className="px-6 md:px-10 max-w-7xl mx-auto">

      {/* HERO BLOCK */}
      <section className="flex flex-col lg:flex-row items-center justify-between py-16 gap-12">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 text-amber-900 text-xs font-semibold mb-6 border border-amber-200/60">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            Gitpod 2.0 Cloud Workspaces
          </div>

          <h1 className="font-extrabold text-5xl md:text-6xl tracking-tight leading-[1.1] text-gray-900">
            Always <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600">
              Ready to Code.
            </span>
          </h1>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed pt-4">
            Spin up fresh, automated dev environments for each task, in the cloud, in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-8">
            <button className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-4 rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-amber-500/25 flex items-center gap-2">
              Try now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
            <p className="text-sm text-gray-500 leading-snug">
              Open a workspace. <br /> Start from any Git context.
            </p>
          </div>
        </div>

        <div className="w-full lg:w-[540px] relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl blur opacity-20 group-hover:opacity-35 transition duration-500"></div>
          <div className="relative bg-white p-3 rounded-2xl shadow-2xl border border-gray-100">
            <img
              src="https://i.pinimg.com/736x/d2/cb/f7/d2cbf778bd96651aef5e763e580bec1b.jpg"
              alt="Gitpod illustration"
              className="w-full h-auto rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* INTERACTIVE TERMINAL BLOCK */}
      <section className="my-20 bg-gray-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl border border-gray-800 relative overflow-hidden">
        <div className="flex items-center justify-between pb-6 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span className="text-xs text-gray-400 font-mono ml-2">bash -- gitpod-cli</span>
          </div>
          <span className="text-xs text-amber-400 font-mono">Live Demo</span>
        </div>

        <div className="my-8 text-xl md:text-2xl font-mono leading-relaxed">
          <span className="text-white font-bold">Select project, </span>
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => handleRunStep(step)}
              className="line-through text-gray-500 hover:text-amber-400 hover:no-underline transition-colors mr-2 cursor-pointer"
            >
              {step},
            </button>
          ))}
          <span className="text-amber-400 font-bold underline">start coding.</span>
        </div>

        <div className="bg-black/60 rounded-xl p-4 font-mono text-xs text-emerald-400 max-h-40 overflow-y-auto border border-gray-800">
          {terminalLogs.map((log, index) => (
            <div key={index} className="py-0.5">{log}</div>
          ))}
        </div>
      </section>

      {/* CI/CD BLOCK */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-10 p-8 md:p-12 bg-white rounded-3xl border border-gray-200/80 shadow-sm my-16">
        <div className="max-w-xl flex flex-col items-start gap-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
            Think CI/CD for dev environments
          </h2>

          <p className="text-gray-600 leading-relaxed">
            We invented prebuilds so application code, configuration and infrastructure
            can all be stored as machine-executable code in your git repositories and
            applied to dev environments automatically and continuously.
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <button className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-6 py-3 rounded-xl transition-all duration-200 active:scale-95 shadow-sm">
              More on prebuilds
            </button>

            <button className="bg-rose-100 hover:bg-rose-200 text-rose-900 font-semibold px-6 py-3 rounded-xl transition-all duration-200 active:scale-95">
              Documentation
            </button>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <img src="https://gitpodclone.netlify.app/img/1.png" alt="Prebuilds illustration" className="w-full max-w-md h-auto object-contain" />
        </div>
      </section>

      {/* EDITOR SHOWCASE */}
      <section className="text-center my-28">
        <h2 className="font-bold text-3xl md:text-4xl text-gray-900 mb-6">
          Remote-first. Secure by design.
        </h2>

        <div className="relative max-w-5xl mx-auto my-8 group">
          <div className="absolute -inset-1 bg-amber-500/20 rounded-3xl blur-xl group-hover:bg-amber-500/30 transition"></div>
          <img
            className="relative rounded-2xl shadow-2xl border border-gray-200 w-full"
            src="https://mintcdn.com/gitpod-13c83c2b/B0bhHlauN_rGiQ4d/images/gitpod-editor.jpg?fit=max&auto=format&n=B0bhHlauN_rGiQ4d&q=85&s=f7c7204443d3a8327d9a9b67b03161a7"
            alt="Gitpod Editor"
          />
        </div>

        <p className="text-center max-w-2xl mx-auto text-base md:text-lg text-gray-600 mt-8 leading-relaxed">
          You no longer need an over-powered laptop to code, Gitpod works just as smoothly
          on a Chromebook or iPad. All you need is a browser.
        </p>

        <div className="flex justify-center flex-wrap gap-4 mt-8">
          <button className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-6 py-2.5 rounded-xl shadow-sm transition-all duration-200 active:scale-95">
            Chrome Extension
          </button>
          <button className="border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 font-semibold px-6 py-2.5 rounded-xl shadow-sm transition-all duration-200 active:scale-95">
            Firefox Extension
          </button>
        </div>
      </section>

      {/* WORKSPACE LAUNCHER BLOCK */}
      <section className="my-28">
        <h2 className="font-bold text-3xl md:text-4xl text-center text-gray-900 mb-12">
          Get started now.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* CONNECT REPO CARD */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-200/80 flex flex-col justify-between text-center">
            <div>
              <h3 className="font-bold text-2xl text-gray-900 mb-2">Connect Git repository</h3>
              <p className="text-gray-500 text-sm mb-8 max-w-sm mx-auto">
                Select a Git provider to start with an existing project.
              </p>

              <div className="flex flex-col gap-3.5 max-w-xs mx-auto">
                <a href="https://about.gitlab.com/" target="_blank" className="bg-[#FC6D26] hover:bg-[#e25b18] text-white font-semibold px-5 py-3 rounded-xl transition-all active:scale-95 text-sm shadow-sm">
                  Continue with GitLab
                </a>
                <a href="https://github.com" target="_blank" className="bg-[#24292E] hover:bg-black text-white font-semibold px-5 py-3 rounded-xl transition-all active:scale-95 text-sm shadow-sm">
                  Continue with GitHub
                </a>
                <a href="https://bitbucket.org/" target="_blank" className="bg-[#0052CC] hover:bg-[#0043a8] text-white font-semibold px-5 py-3 rounded-xl transition-all active:scale-95 text-sm shadow-sm">
                  Continue with Bitbucket
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-gray-100">
              <p className="text-gray-500 mb-3 text-xs">Or enter repository URL directly:</p>
              <div className="flex gap-2 max-w-xs mx-auto">
                <input
                  type="text"
                  placeholder="https://github.com/user/repo"
                  value={gitUrl}
                  onChange={(e) => setGitUrl(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <button
                  onClick={() => gitUrl && alert(`Launching: gitpod.io/#${gitUrl}`)}
                  className="bg-amber-500 text-black font-bold text-xs px-3 py-2 rounded-lg hover:bg-amber-600 transition"
                >
                  Open
                </button>
              </div>
            </div>
          </div>

          {/* EXAMPLE WORKSPACES */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-200/80 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Launch an example workspace
            </h3>
            <p className="text-gray-500 text-sm mb-8">
              Dive into one of our template workspaces
            </p>

            <div className="space-y-3">
              {[
                { name: "Node or TypeScript", icon: "typescript/typescript-original.svg" },
                { name: "Python", icon: "python/python-original.svg" },
                { name: "Go", icon: "go/go-original-wordmark.svg" },
                { name: "Rust", icon: "rust/rust-plain.svg" },
                { name: "Java", icon: "java/java-original.svg" },
                { name: "Svelte", icon: "svelte/svelte-original.svg" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between bg-gray-50 hover:bg-amber-50/50 p-3.5 rounded-xl transition-all border border-transparent hover:border-amber-200"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={`https://raw.githubusercontent.com/devicons/devicon/master/icons/${item.icon}`}
                      alt={item.name}
                      className="w-7 h-7"
                    />
                    <span className="font-semibold text-gray-800 text-sm">{item.name}</span>
                  </div>
                  <button
                    onClick={() => handleLaunchWorkspace(item.name)}
                    disabled={activeWorkspace === item.name}
                    className="bg-gray-900 hover:bg-black text-white font-medium px-4 py-2 rounded-lg text-xs transition-all active:scale-95 disabled:opacity-50"
                  >
                    {activeWorkspace === item.name ? "Launching..." : "Launch workspace"}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}