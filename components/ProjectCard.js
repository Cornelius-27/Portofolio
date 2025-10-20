export default function ProjectCard({ title, description, link = '#' }) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="bg-slate-800/40 rounded-xl p-6 border border-slate-700 hover:border-sky-500 transition-transform transform hover:-translate-y-2 shadow-md hover:shadow-2xl">
        <h3 className="text-xl font-bold text-sky-300 mb-2">{title}</h3>
        <p className="text-slate-300 leading-relaxed">{description}</p>
      </div>
    </a>
  );
}