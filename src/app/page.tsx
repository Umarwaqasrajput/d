export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-12 space-y-8">
      {/* Heading */}
      <div>
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
          Welcome to My Website
        </h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Ye simple Next.js website hai jisme Home, About aur Contact pages hain. 
          Tailwind CSS ke sath ye modern aur responsive hai.
        </p>
      </div>

      {/* Image Box */}
      <div className="relative group">
        <img
          src="/d.jpg"
          alt="My Picture"
          className="w-50 h-auto rounded-2xl shadow-2xl border-4 border-black transform transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/30 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
          <p className="text-white text-lg font-semibold">This is my photo</p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="space-x-4">
        <a
          href="/about"
          className="px-6 py-3 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 transition"
        >
          About
        </a>
        <a
          href="/contact"
          className="px-6 py-3 bg-purple-600 text-white rounded-full shadow hover:bg-purple-700 transition"
        >
          Contact
        </a>
      </div>
    </section>
  );
}
