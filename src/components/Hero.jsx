export default function Hero() {
  return (
    <section
      id="domov"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://loremflickr.com/1200/800/electrician,wiring?random=1"
          alt="Elektrikár pri práci na elektroinštalácii"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/60 via-gray-950/40 to-gray-950" />
      </div>

      {/* Decorative shapes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-400/5 rounded-full blur-3xl" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-400 font-semibold tracking-wide uppercase text-sm mb-4">
              Spoľahlivý elektrikár v Bratislave
            </p>
            <h1
              className="text-5xl md:text-6xl font-bold leading-tight text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Profesionálne elektro&shy;inštalácie s&nbsp;garanciou kvality
            </h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto lg:mx-0 text-gray-300 opacity-80 mb-8">
              Volám sa Peter a už viac ako 15 rokov sa starám o bezpečné a spoľahlivé
              elektrické rozvody v domácnostiach aj firmách po celej Bratislave.
              Od kompletných rekonštrukcií až po rýchle opravy — vždy načas a bez kompromisov.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#kontakt"
                className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-lg shadow-md hover:shadow-lg text-lg font-semibold transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950"
              >
                Nezáväzná konzultácia
              </a>
              <a
                href="#sluzby"
                className="border border-gray-600 hover:border-blue-400 text-gray-200 hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950"
              >
                Pozrieť služby
              </a>
            </div>

            {/* Trust signals */}
            <div className="mt-12 flex flex-wrap gap-8 justify-center lg:justify-start text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-blue-400 text-lg" aria-hidden="true">✓</span>
                <span>15+ rokov skúseností</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-blue-400 text-lg" aria-hidden="true">✓</span>
                <span>Certifikovaný elektrikár</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-blue-400 text-lg" aria-hidden="true">✓</span>
                <span>Záruka na prácu</span>
              </div>
            </div>
          </div>

          {/* Right column image */}
          <div className="hidden lg:block">
            <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://loremflickr.com/800/800/electrician,tools?random=2"
                alt="Profesionálne elektrikárske nástroje"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
