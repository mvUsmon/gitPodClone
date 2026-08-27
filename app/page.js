import Link from "next/link";

export default function Home() {

  return (
    <main className="p-10">
      {/* Gitpod 1 Block */}
      <div className="p-4">
        <h1 className="font-bold text-5xl">Always  Ready to Code.</h1>

        <p className="">Spin up fresh, automated dev environments</p>
        <p>for each task, in the cloud, in seconds.</p>

      </div>

      <div className="flex p-4">
        <button className="bg-black text-white px-5 py-1 rounded-lg ">Try now</button>
        <p>Open a workspace. Start from any Git context.</p>



      </div>

      {/* Gitpod 2 Block */}

      <div className="text-3xl">
        <h1 className="font-bold">Select project,</h1>
        <del className="text-gray-400">check dependencies, checkout branch, view readme.txt, install tools, run build, run test, </del>
        <h1 className="font-bold">start coding.</h1>
      </div>


      {/* Gitpod 3 Block */}
      <br></br>
      <div className="flex items-center justify-between gap-8 p-8  rounded-xl">
        {/* Chap tarafdagi matnlar va tugmalar bloki */}
        <div className="max-w-xl flex flex-col items-start gap-4">
          <h1 className="text-3xl font-bold">Think CI/CD for dev environments</h1>

          <p className="text-gray-600">
            We invented prebuilds so application code, configuration and infrastructure
            can all be stored as machine-executable code in your git repositories and
            applied to dev environments automatically and continuously.
          </p>

          <div className="flex gap-4 mt-4">
            <button className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-5 py-2 rounded-lg">
              More on prebuilds
            </button>
            <button className="bg-rose-300 hover:bg-rose-400 text-black font-semibold px-5 py-2 rounded-lg">
              Documentation
            </button>
          </div>
        </div>

        <img src="https://gitpodclone.netlify.app/img/1.png" alt="img" className="w-1/2" />
      </div>

      {/* Gitpod 4 Block */}

      <div>

        <div>
          <h1 className="font-bold text-3xl text-center m-4 mt-[100px]">Remote-first. Secure by design.</h1>
        </div>
        <img className="mt-[50px]" src="https://mintcdn.com/gitpod-13c83c2b/B0bhHlauN_rGiQ4d/images/gitpod-editor.jpg?fit=max&auto=format&n=B0bhHlauN_rGiQ4d&q=85&s=f7c7204443d3a8327d9a9b67b03161a7" alt="img" />
        <p>You no longer need an over-powered laptop to code,
           Gitpod works just as smoothly on a Chromebook or iPad.
            All you need is a browser. Gitpod centralizes all source 
            code and never stores it on insecure machines and networks.</p>

      </div>
    </main>
  );
}