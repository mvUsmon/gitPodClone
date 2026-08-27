import Link from "next/link";

const posts = [
    {
        id: 1,
        title: "JavaScript nima?",
        dscrpt: "JavaScript dasturlash tili.",
    },
    {
        id: 2,
        title: "Next.Js nima?",
        dscrpt: "Next.Js yordamida zamonaviy web saytlar yaratish.",
    },
    {
        id: 3,
        title: "React nima?",
        dscrpt: "JavaScript kutubxonasi.",
    },
];

export default function BlogPage() {
    return (
        <main className="max-w-6x1 mx-auto px-5 py-12">
            <h1 className="text-4x1 font-bold text-center mb-10">Blog</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {posts.map((post) => (
                    <div
                        key={post.id}
                        className="bg-gray-100 border border-gray-200 rounded-2x1 p-6"
                    >
                        <h2 className="text-2x1 font-bold mb-3">{post.title}</h2>

                        <p className="text-gray-600 leading-7 mb-5">{post.dscrpt}</p>

                        <Link
                            href={`/blog/${post.id}`}
                            className="inline-block bg-black text-white px-5 py-2.5 rounded-ld hover:bg-gray-800 transition"
                        >
                            Batafsil 👉
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    )
}