import { useEffect, useState } from "react";

// export default function App2() {
//   const [isDark, setIsDark] = useState(true);

//   // ✅ Run this only once on mount
//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme");

//     if (
//       savedTheme === "dark" ||
//       (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
//     ) {
//       document.documentElement.classList.add("dark");
//       setIsDark(true);
//     } else {
//       document.documentElement.classList.remove("dark");
//       setIsDark(false);
//     }
//   }, []); // ✅ empty array means run only once

//   // ✅ Sync changes when user toggles
//   useEffect(() => {
//     if (isDark) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("theme", "light");
//     }
//   }, [isDark]);

//   const toggleTheme = () => {
//     console.log("Toggle clicked");
//     setIsDark((prev) => !prev);
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
//       <h1 className="text-4xl font-bold mb-4">
//         🌙 Dark Mode System (TypeScript)
//       </h1>
//       <p className="text-gray-500 dark:text-gray-200 mb-6">
//         The entire app is dark by default.
//       </p>
//       <div className="text-4xl text-red-500">Tailwind Test</div>

//       <button
//         onClick={toggleTheme}
//         className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
//       >
//         Toggle Theme
//       </button>
//     </div>
//   );
// }

export default function App2() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-black dark:bg-gray-900 dark:text-white">
      <h1 className="text-4xl font-bold">Dark Mode Test 🌗</h1>
    </div>
  );
}
