import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import ProjectCard from '@/components/ProjectCard';
import styles from './page.module.css';

export default function Home() {
  return (
    // Latar belakang utama: abu-abu netral
    <div className="bg-gray-100 dark:bg-slate-900 text-slate-900 dark:text-slate-200 antialiased min-h-screen">
      <Header />

      <main className={`container mx-auto px-6 py-20 ${styles.page}` }>
        <section className="flex flex-col md:flex-row items-center gap-6 mb-20">
          <div className="flex-shrink-0">
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-sky-300">Cornelius Clarence T.</h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl">
              Mahasiswa Teknik Informatika yang berfokus pada pengembang web & game. Saya ingin membuat produk yang menyenangkan, mudah diakses dan edukatif bagi semua orang .
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#projects" className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-sky-500">Lihat Proyek</a>
              <a href="#contact" className="border border-slate-600 text-slate-200 py-2 px-4 rounded-lg hover:bg-slate-800">Kontak</a>
            </div>
          </div>
        </section>

        <section id="projects" className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Project</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard 
              title="VR ToolHouse" 
              description="Simulasi Virtual Reality untuk mempelajari cara kerja mesin industri secara interaktif dan aman."
            />
            <ProjectCard 
              title="Website Portofolio" 
              description="Situs pribadi ini dibangun menggunakan Next.js dan Tailwind CSS untuk menampilkan karya saya."
            />
            <ProjectCard 
              title="Game Platformer 2D" 
              description="Game platformer yang dikembangkan dengan Unity, berfokus pada gameplay yang responsif dan desain level yang menantang."
            />
          </div>
        </section>

        <section id="contact" className="text-center py-12 px-6">
          <div className="bg-slate-800/40 border border-slate-700 rounded-lg max-w-2xl mx-auto py-10 px-6">
            <h3 className="text-2xl md:text-3xl font-bold mb-3">Mari Terhubung</h3>
            <p className="text-slate-400 mb-6">Terbuka untuk kolaborasi, magang, atau diskusi proyek. Kirim pesan dan kita ngobrol!</p>
            <a href="mailto:cornelius.clarence@example.com" className="inline-block bg-sky-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-sky-500">Kirim Email</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}