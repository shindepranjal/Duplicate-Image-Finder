export default function Footer() {
  return (
    <footer className="text-center py-6 mt-12 border-t border-gray-200 dark:border-gray-700">
      <p className="text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} DuplicateFinder. All rights reserved.
      </p>
    </footer>
  );
}