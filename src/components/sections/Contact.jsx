import { RevealOnScroll } from "../RevealOnScroll";

export const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20 bg-white"
    >
      <RevealOnScroll>
        <div className="px-4 w-full min-w-[300px] md:w-[600px] p-6 text-center">
          <h2 className="text-3xl font-bold mb-12 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Kontaktinformationen
          </h2>

          <div className="grid grid-cols-1 gap-8">
            {/* بطاقة البريد الإلكتروني */}
            <div className="p-6 rounded-xl border border-gray-200 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)] transition-all bg-slate-50">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">
                E-Mail
              </h3>
              <a 
                href="mailto:tahabelkacemi0@gmail.com" 
                className="text-xl md:text-2xl font-bold text-blue-800 hover:text-blue-600 transition-colors"
              >
                tahabelkacemi0@gmail.com
              </a>
            </div>

            {/* بطاقة الهاتف */}
            <div className="p-6 rounded-xl border border-gray-200 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)] transition-all bg-slate-50">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">
                Telefon
              </h3>
              <a 
                href="tel:+213674759654" 
                className="text-xl md:text-2xl font-bold text-blue-800 hover:text-blue-600 transition-colors"
              >
                +213 674 75 96 54
              </a>
            </div>

            {/* بطاقة الموقع */}
            <div className="p-6 rounded-xl border border-gray-200 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)] transition-all bg-slate-50">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">
                Standort
              </h3>
              <p className="text-xl md:text-2xl font-bold text-gray-800">
                Sidi Bel Abbès, Algerien
              </p>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-gray-500">
              Ich freue mich auf Ihre Nachricht oder Ihren Anruf.
            </p>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};