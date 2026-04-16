import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Berufserfahrung
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* المحطة 1: مساعد مخبري */}
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
              <h3 className="text-xl font-bold mb-2">Laborassistent</h3>
              <p className="text-gray-400 mb-4">
                Praktikum am <span className="font-bold text-white">Izad-Institut</span>. Durchführung medizinischer Analysen und Unterstützung bei diagnostischen Verfahren sowie Labororganisation.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Diagnostik", "Labor"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-400 my-4 font-bold">09/2025 – 02/2026</span>
              </div>
            </div>

            {/* المحطة 2: مساعد ممرض */}
            <div className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">Krankenpflegehelfer</h3>
              <p className="text-gray-400 mb-4">
                Erwerb fundierter pflegerischer Kompetenzen und <span className="font-bold text-white">Patientenbetreuung</span>. Fokus auf Hygiene und Unterstützung des Fachpersonals.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Pflege", "Hygiene"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm transition hover:bg-blue-500/20 hover:-translate-y-0.5 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-400 my-4 font-bold">09/2023 – 02/2024</span>
              </div>
            </div>

            {/* المحطة 3: مساعد طبيب */}
            <div className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">Arztassistent</h3>
              <p className="text-gray-400 mb-4">
                Assistenz bei medizinischen Untersuchungen und <span className="font-bold text-white">Praxisorganisation</span>. Durchführung administrativer Aufgaben im Gesundheitswesen.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Medizin", "Organisation"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm transition hover:bg-blue-500/20 hover:-translate-y-0.5 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-400 my-4 font-bold">09/2022 – 02/2023</span>
              </div>
            </div>

            {/* المحطة 4: مدخل بيانات */}
            <div className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)] transition-all">
              <h3 className="text-xl font-bold mb-2">Datenerfasser</h3>
              <p className="text-gray-400 mb-4">
                Berufserfahrung bei der <span className="font-bold text-white">Hasnaoui-Gruppe</span>. Präzise Dokumentation und Verwaltung von Datenbeständen.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["Dokumentation", "Präzision"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm transition hover:bg-blue-500/20 hover:-translate-y-0.5 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-400 my-4 font-bold">10/2024 – 11/2024</span>
              </div>
            </div>

          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};