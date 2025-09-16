export default function ContactPage() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-12 space-y-6">
      <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-600 to-red-600 text-transparent bg-clip-text">
        Contact Us
      </h1>
      <p className="max-w-xl text-gray-700">
        Agar aapko contact karna hai to neeche diye gaye email ya social media 
        links use karen.
      </p>

      {/* Contact Info */}
      <div className="space-y-3">
        <p className="text-lg">
          📧 Email:{" "}
          <a
            href="umarwaqasrajput552@gmail.com"
            className="text-blue-600 underline hover:text-blue-800"
          >
            umarwaqasrajput552@gmail.com
          </a>
        </p>
        <p className="text-lg">
          📱 Phone:{" "}
          <span className="font-semibold text-gray-800">‪+92 300 119 6030‬</span>
        </p>
      </div>

      {/* Button back to Home */}
      <a
        href="/"
        className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 transition"
      >
        Back to Home
      </a>
    </section>
  );
}
