import Link from "next/link";

const posts = {
  1: {
    title: "JavaScript nima?",
    content:
      "JavaScript — web sahifalarni interaktiv va dinamik qilish uchun ishlatiladigan dasturlash tili. U frontend va backend dasturlashda keng qo‘llaniladi.",
  },

  2: {
    title: "Next.js nima?",
    content:
      "Next.js — React asosida qurilgan zamonaviy framework. U tezkor va SEO uchun qulay web saytlar yaratishga yordam beradi.",
  },

  3: {
    title: "React haqida",
    content:
      "React — foydalanuvchi interfeyslarini yaratish uchun ishlatiladigan JavaScript kutubxonasi. React komponentlar yordamida katta loyihalarni qulay boshqarish mumkin.",
  },
};

export default async function BlogPost({ params }) {
  const { id } = await params;

  const post = posts[id];

  if (!post) {
    return (
      <main className="max-w-4xl mx-auto px-5 py-12">
        <h1 className="text-4xl font-bold mb-6">Post topilmadi</h1>

        <Link
          href="/blog"
          className="inline-block bg-black text-white px-5 py-2.5 rounded-lg hover:bg-gray-800"
        >
          Blogga qaytish
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-5 py-12">
      <Link
        href="/blog"
        className="inline-block mb-8 text-gray-600 hover:text-black"
      >
        ← Blogga qaytish
      </Link>

      <article className="bg-gray-100 border border-gray-200 rounded-2xl p-8">
        <h1 className="text-4xl font-bold mb-6">{post.title}</h1>

        <p className="text-lg text-gray-600 leading-8">{post.content}</p>
      </article>
    </main>
  );
}
