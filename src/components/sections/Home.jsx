import { useState, useEffect } from "react";
import { RevealOnScroll } from "../RevealOnScroll";

export const Home = () => {
  const images = [
    "/images/p-new-1.jpg", 
    "/images/p-new-2.jpg",
    "/images/p-new-3.jpg",
    "/images/p-new-4.jpg",
    "/images/p-new-5.jpg",
    "/images/p-new-6.jpg"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    },2000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-900 py-20"
    >
      <div className="max-w-7xl mx-auto px-4 w-full z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* الجانب الأيسر: المعلومات الشخصية */}
          <RevealOnScroll>
            <div className="text-left p-8 md:p-12 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent leading-tight">
                Hallo, ich bin <br />
                <span className="text-white">Taha Bachir Belkacemi</span>
              </h1>

              <p className="text-gray-200 text-lg md:text-xl mb-8 leading-relaxed">
                Angehender <span className="font-bold text-blue-400 text-2xl">Pflegefachmann</span> mit fundierter Erfahrung als 
                <span className="font-bold text-blue-300"> Arztassistent</span> und einer Leidenschaft für die 
                <span className="font-bold text-blue-300"> Patientenbetreuung</span>. 
                Ich besitze das <span className="font-bold text-blue-300">Goethe-Zertifikat B2</span>.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#about"
                  className="bg-blue-600 text-white py-3 px-8 rounded-full font-bold transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                >
                  Über mich
                </a>
                <a
                  href="#contact"
                  className="border-2 border-white/20 text-white py-3 px-8 rounded-full font-bold transition-all hover:-translate-y-1 hover:bg-white/10"
                >
                  Kontakt
                </a>
              </div>
            </div>
          </RevealOnScroll>

          {/* الجانب الأيمن: معرض الصور (الآن الصور واضحة تماماً) */}
          <RevealOnScroll>
            <div className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/5">
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentImage ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ 
                    backgroundImage: `url(${img})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
              ))}
              {/* تظليل خفيف جداً على الأطراف فقط ليعطي عمقاً */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </RevealOnScroll>

        </div>
      </div>

      {/* خلفية بعيدة جداً لإعطاء روح للموقع (اختياري) */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900 via-slate-900 to-black" />
    </section>
  );
};