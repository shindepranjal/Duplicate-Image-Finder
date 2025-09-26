import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (localStorage.theme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    } else {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    }
    setDarkMode(!darkMode);
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-white dark:bg-dark">
      <h1 className="text-2xl font-bold text-primary">DuplicateFinder</h1>
      <div className="flex gap-6">
        <Link href="/download">Download</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <button
        onClick={toggleDarkMode}
        className="ml-6 px-3 py-1 rounded border border-primary text-primary hover:bg-primary hover:text-white transition"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>
    </nav>
  );
}