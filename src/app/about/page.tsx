export default function AboutPage() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-12 space-y-6">
      <h1 className="text-4xl font-extrabold bg-gradient-to-r from-green-600 to-teal-600 text-transparent bg-clip-text">
        About Us
      </h1>
      <p className="max-w-2xl text-gray-700">
        Ye About page hai. Yahan aap apne bare mein, apni skills, projects aur 
        experience likh sakte hain. Next.js aur Tailwind CSS ke sath ye website 
        modern aur responsive banayi gayi hai.
      </p>
      <div className="mt-6">
        <img
          src="/d.jpg"
          alt="About Image"
          className="w-50 rounded-2xl shadow-lg border transform hover:scale-105 transition"
        />
      </div>
    </section>
  );
}
