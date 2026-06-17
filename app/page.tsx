import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <div className="bg-white rounded-3xl shadow-xl p-12 max-w-2xl">
        <h1 className="text-6xl font-bold text-pink-700 mb-6">
          Welcome to Rose Restaurant!
        </h1>

        <p className="text-xl text-pink-500 mb-8">
          Delicious food made with love
        </p>

        <p className="mb-10 text-gray-600">
          Explore our menu, discover desserts,
          drinks, appetizers and main courses.
        </p>

        <Link
          href="/menu"
          className="bg-pink-200 text-pink-900 border border-pink-300 px-8 py-4 rounded-2xl text-xl hover:bg-pink-300 transition"
        >
          View Menu
        </Link>
      </div>
    </main>
  );
}