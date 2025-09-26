// export default function Home() {
//   return (
//     <section className="text-center py-20">
//       <h1 className="text-5xl font-bold text-primary mb-6">
//         Find & Remove Duplicate Files Easily
//       </h1>
//       <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
//         A cross-platform tool to clean up your storage instantly.
//       </p>
//       <a
//         href="/download"
//         className="px-6 py-3 bg-primary text-white rounded-lg text-lg shadow hover:bg-orange-500 transition"
//       >
//         Download Now
//       </a>
//     </section>
//   );
// }



//  import Layout from "../components/Layout";
// import Button from "../components/Button";

// export default function Home() {
//   return (
//     <Layout>
//       {/* Hero Section */}
//       <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-black to-neutral-900 dark:from-gray-100 dark:to-gray-200 transition-colors">
//         <h1 className="text-5xl font-extrabold text-orange-500 mb-6">
//           Duplicate Finder
//         </h1>
//         <p className="text-lg text-gray-300 dark:text-gray-700 max-w-2xl mb-6">
//           Find and delete duplicate files instantly. Save space, stay organized, 
//           and keep your storage clutter-free across Windows, Mac, and Linux.
//         </p>
//         <div className="flex gap-4">
//           <Button className="bg-orange-500 hover:bg-orange-600 text-white text-lg">
//             Download Now
//           </Button>
//           <Button className="bg-gray-700 hover:bg-gray-800 dark:bg-gray-300 dark:hover:bg-gray-400 text-white dark:text-black text-lg">
//             Learn More
//           </Button>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-16 px-6 bg-neutral-950 dark:bg-gray-100 transition-colors">
//         <h2 className="text-3xl font-bold text-center text-orange-500 mb-12">
//           Why Choose Duplicate Finder?
//         </h2>
//         <div className="grid md:grid-cols-3 gap-10 text-center">
//           <div className="p-6 bg-neutral-900 dark:bg-white shadow-lg rounded-xl">
//             <h3 className="text-xl font-semibold mb-4 text-orange-400">
//               ⚡ Lightning Fast
//             </h3>
//             <p className="text-gray-300 dark:text-gray-700">
//               Scan thousands of files in seconds with our optimized engine.
//             </p>
//           </div>
//           <div className="p-6 bg-neutral-900 dark:bg-white shadow-lg rounded-xl">
//             <h3 className="text-xl font-semibold mb-4 text-orange-400">
//               🔒 Privacy First
//             </h3>
//             <p className="text-gray-300 dark:text-gray-700">
//               Your files never leave your computer. 100% offline detection.
//             </p>
//           </div>
//           <div className="p-6 bg-neutral-900 dark:bg-white shadow-lg rounded-xl">
//             <h3 className="text-xl font-semibold mb-4 text-orange-400">
//               💻 Cross Platform
//             </h3>
//             <p className="text-gray-300 dark:text-gray-700">
//               Available for Windows, Mac, and Linux with native installers.
//             </p>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// }










import Button from "../components/Button";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-b from-black to-neutral-900 dark:from-gray-100 dark:to-gray-200 transition-colors">
        <h1 className="text-5xl font-extrabold text-orange-500 mb-6">
          Duplicate Finder
        </h1>
        <p className="text-lg text-gray-300 dark:text-gray-700 max-w-2xl mb-6">
          Find and delete duplicate files instantly. Save space, stay organized,
          and keep your storage clutter-free across Windows, Mac, and Linux.
        </p>
        <div className="flex gap-4">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white text-lg">
            Download Now
          </Button>
          <Button className="bg-gray-700 hover:bg-gray-800 dark:bg-gray-300 dark:hover:bg-gray-400 text-white dark:text-black text-lg">
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-neutral-950 dark:bg-gray-100 transition-colors">
        <h2 className="text-3xl font-bold text-center text-orange-500 mb-12">
          Why Choose Duplicate Finder?
        </h2>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="p-6 bg-neutral-900 dark:bg-white shadow-lg rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-orange-400">
              ⚡ Lightning Fast
            </h3>
            <p className="text-gray-300 dark:text-gray-700">
              Scan thousands of files in seconds with our optimized engine.
            </p>
          </div>
          <div className="p-6 bg-neutral-900 dark:bg-white shadow-lg rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-orange-400">
              🔒 Privacy First
            </h3>
            <p className="text-gray-300 dark:text-gray-700">
              Your files never leave your computer. 100% offline detection.
            </p>
          </div>
          <div className="p-6 bg-neutral-900 dark:bg-white shadow-lg rounded-xl">
            <h3 className="text-xl font-semibold mb-4 text-orange-400">
              💻 Cross Platform
            </h3>
            <p className="text-gray-300 dark:text-gray-700">
              Available for Windows, Mac, and Linux with native installers.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
