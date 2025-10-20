// src/components/Footer.js
export default function Footer() {
  return (
    <footer className="w-full bg-gray-200 dark:bg-slate-900 border-t border-slate-300 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 text-center text-slate-700 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} Cornelius Clarence T. — Semua Hak Cipta Dilindungi.</p>
      </div>
    </footer>
  );
}