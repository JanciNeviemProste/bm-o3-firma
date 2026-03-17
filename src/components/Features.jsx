const SERVICES = [
  {
    icon: (
      <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Kompletné elektroinštalácie',
    description:
      'Navrhujem a realizujem elektroinštalácie pre novostavby, byty aj rodinné domy. Každý projekt začínam dôkladnou obhliadkou a prípravou technickej dokumentácie podľa platných noriem STN. Používam výhradne kvalitné materiály od overených výrobcov, ako sú Schneider Electric a Legrand. Výsledkom je bezpečná a spoľahlivá elektrická sieť, ktorá vám bude slúžiť desiatky rokov.',
    image: 'https://loremflickr.com/800/600/electrical,installation?random=3',
    imageAlt: 'Inštalácia elektrických rozvodov v novostavbe',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Revízie a odborné prehliadky',
    description:
      'Vykonávam pravidelné revízie elektrických zariadení v súlade so zákonom č. 124/2006 Z. z. a vyhláškou č. 508/2009 Z. z. Revízna správa je nevyhnutná pri kolaudácii, zmene majiteľa nehnuteľnosti alebo pri poistných udalostiach. Kontrolujem stav rozvádzačov, ističov, zásuviek aj uzemnenia. Každú revíziu ukončím podrobným protokolom s odporúčaniami na odstránenie prípadných nedostatkov.',
    image: 'https://loremflickr.com/800/600/electrical,safety,inspection?random=4',
    imageAlt: 'Odborná revízia elektrického rozvádzača',
  },
  {
    icon: (
      <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Opravy a pohotovostný servis',
    description:
      'Keď vypadne elektrický prúd alebo zistíte poruchu, nemusíte čakať. Ponúkam rýchly pohotovostný servis po celej Bratislave s príchodom do 60 minút. Diagnostikujem a opravím skraty, výpadky ističov, poškodené zásuvky, nefunkčné osvetlenie či problémy s rozvádzačom. V prípade havárie som dostupný aj cez víkendy a sviatky. Bezpečnosť vašej domácnosti je mojou prioritou.',
    image: 'https://loremflickr.com/800/600/electrician,repair?random=5',
    imageAlt: 'Elektrikár opravujúci elektrickú poruchu',
  },
]

export default function Features() {
  return (
    <section id="sluzby" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-semibold tracking-wide uppercase text-sm mb-2">Čo pre vás môžem urobiť</p>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Moje služby
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ponúkam široké spektrum elektrikárskych služieb pre domácnosti aj firmy.
            Každú zákazku riešim osobne, aby ste mali istotu profesionálneho výsledku.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-base leading-relaxed">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
