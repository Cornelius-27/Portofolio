// src/components/Header.js
export default function Header() {
  return (
    <header className="w-full bg-gray-200 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-lg md:text-2xl font-bold text-sky-600 dark:text-sky-300">Cornelius Clarence T.</h1>
        <nav className="space-x-6 text-slate-700 dark:text-slate-200">
          <a href="#about" className="hover:text-sky-600 dark:hover:text-sky-300 transition-colors">Tentang</a>
          <a href="#projects" className="hover:text-sky-600 dark:hover:text-sky-300 transition-colors">Proyek</a>
          <a href="#contact" className="hover:text-sky-600 dark:hover:text-sky-300 transition-colors">Kontak</a>
        </nav>
      </div>
    </header>
  );
}