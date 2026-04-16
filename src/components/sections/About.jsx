import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden"
    >
      {/* طبقة الخلفية: صورتك الشخصية */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('/images/p-new-3.jpg')`, // استبدل هذا بمسار صورتك
          filter: 'brightness(0.7)' // لتقليل سطوع الصورة قليلاً لتبرز النصوص
        }}
      />
      
      {/* طبقة عازلة داكنة خفيفة لضمان التباين */}
      <div className="absolute inset-0 bg-slate-900/40 z-10" />

      <RevealOnScroll>
        <div className="relative z-20 max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent text-center drop-shadow-sm">
            Über mich
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* بطاقة التعريف الشخصي - استخدام Glassmorphism */}
            <div className="p-6 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md hover:-translate-y-1 transition-all shadow-xl">
              <h3 className="text-xl font-bold mb-4 text-white">Persönliches Profil</h3>
              <p className="text-gray-100 mb-4 leading-relaxed">
                Mein Name ist <span className="font-bold text-blue-300 text-lg">Taha Bachir Belkacemi</span>. 
                Ich bin ein hochmotivierter junger Mann, der sich leidenschaftlich für die professionelle Patientenversorgung einsetzt. 
                Durch meine fundierten medizinischen Ausbildungen  <span className="font-bold text-blue-300">Arztassistent</span> و <span className="font-bold text-blue-300">Krankenpflegehelfer</span> verfüge ich bereits über praktische Vorkنntnisse.
              </p>
            </div>

            {/* بطاقة اللغات */}
            <div className="p-6 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md hover:-translate-y-1 transition-all shadow-xl">
              <h3 className="text-xl font-bold mb-4 text-white">Sprachkenntnisse</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-blue-600 text-white py-1 px-3 rounded-full text-sm font-bold shadow-md">
                  Deutsch B2 (Goethe) 
                </span>
                <span className="bg-white/20 text-blue-200 py-1 px-3 rounded-full text-sm font-semibold border border-white/10">
                  Französisch B1 
                </span>
                <span className="bg-white/10 text-gray-300 py-1 px-3 rounded-full text-sm font-semibold border border-white/5">
                  Englisch A2 
                </span>
              </div>
              <p className="text-sm text-gray-200">Muttersprache: Arabisch </p>
            </div>

            {/* بطاقة الهدف المهني */}
            <div className="p-6 rounded-xl border border-white/20 bg-blue-500/10 backdrop-blur-md hover:-translate-y-1 transition-all shadow-xl md:col-span-2">
              <h3 className="text-xl font-bold mb-2 text-blue-400 font-serif">Mein Ziel</h3>
              <p className="text-white text-lg leading-relaxed italic border-l-4 border-blue-500 pl-4">
                "Eine Ausbildung zum <span className="font-bold text-blue-300">Pflegefachmann</span> in Deutschland, um Theorie und Praxis auf höchstem Niveau zu vereinen."
              </p>
            </div>

            {/* بطاقة الكفاءات */}
            <div className="p-6 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md hover:-translate-y-1 transition-all shadow-xl md:col-span-2">
              <h3 className="text-xl font-bold mb-4 text-white">Medizinische Kompetenzen</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Krankenpflege", "Laborassistenz", 
                  "Arztassistent", "Patientenbetreuung", 
                  "Pädagogik", "Organisation", "Teamfähigkeit"
                ].map((skill, key) => (
                  <span
                    key={key}
                    className="bg-white/10 text-white py-2 px-4 rounded-lg text-sm font-bold transition hover:bg-blue-600 border border-white/10 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};