export default function Download() {
  return (
    <>
      {/* Download Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-neutral-900 dark:from-gray-100 dark:to-gray-200 text-center transition-colors">
        <h1 className="text-4xl font-extrabold text-orange-500 mb-6">
          Download Duplicate Finder
        </h1>
        <p className="text-lg text-gray-300 dark:text-gray-700 max-w-2xl mx-auto mb-10">
          Works offline. Free up to 1MB. Upgrade to Premium for larger files and
          advanced features.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          <a
            href="#"
            className="px-6 py-4 rounded-xl shadow-lg bg-neutral-900 dark:bg-white border text-gray-200 dark:text-black hover:bg-orange-600 hover:text-white transition"
          >
            🪟 Windows (.exe)
          </a>
          <a
            href="#"
            className="px-6 py-4 rounded-xl shadow-lg bg-neutral-900 dark:bg-white border text-gray-200 dark:text-black hover:bg-orange-600 hover:text-white transition"
          >
            🍎 Mac (.dmg)
          </a>
          <a
            href="#"
            className="px-6 py-4 rounded-xl shadow-lg bg-neutral-900 dark:bg-white border text-gray-200 dark:text-black hover:bg-orange-600 hover:text-white transition"
          >
            🐧 Linux (.AppImage)
          </a>
        </div>
      </section>
    </>
  );
}
