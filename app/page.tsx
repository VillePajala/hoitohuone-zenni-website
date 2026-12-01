import Image from 'next/image';

// Vello's own embed mode (&embed). No services= param, so the visitor picks the treatment inside the widget.
const bookingEmbedUrl = 'https://booking.vello.fi/hoitohuonezenni?lang=fi&embed';
const bookingUrl = 'https://booking.vello.fi/hoitohuonezenni?lang=fi';

const services = [
  {
    name: 'BodyMind energiahoito',
    duration: '1 h 15 min',
    price: '60 €',
    note: 'Lähihoito Lappeenrannassa',
  },
  {
    name: 'BodyMind energiahoito, etähoito',
    duration: '1 h',
    price: '60 €',
    note: 'Hoito etänä, kotoa käsin',
  },
  {
    name: 'Konsultaatio',
    duration: '1 h 15 min',
    price: '60 €',
    note: 'Esim. tunnepuolen haasteet, pelot, stressi, unettomuus ja ahdistus',
  },
];

const intro = [
  'Olen Jenni Huttunen, kokonaisvaltaisen hyvinvoinnin ohjaaja ja auttaja, energiahoitaja. Minulla on aito halu auttaa ihmisiä voimaan paremmin sekä kehon että mielen tasolla. Minulle on erityisen tärkeää kiireetön läsnäolo, lempeä arjen tuki sekä turvallisen ja hyväksyvän tilan luominen, jossa jokainen saa tulla kohdatuksi juuri omana itsenään.',
  'Hoidoissani yhdistän monipuolista osaamistani yksilöllisesti juuri sinun tilanteeseesi sopivaksi. Teen energeettistä jäsenkorjausta ja kivunhoitoa, joilla tasapainotamme kehon energiavirtauksia sekä helpotamme fyysisiä kiputiloja ja jännityksiä hellävaraisesti. Huomioin aina keholliset vaivat ja mielen yhteyden osana kokonaisuutta, sillä tunnekuormat ja käsittelemättömät asiat heijastuvat usein myös fyysisenä oireiluna. Jäsenkorjaus auttaa kehon liikkuvuuden parantamisessa, virheasentojen purkamisessa sekä kehon omien paranemisprosessien aktivoinnissa. Lisäksi hoidossa avataan ja puhdistetaan myös energiakeho ja sitä kautta aktivoidaan myös esimerkiksi sisäelinten toimintaa. Hoito vaikuttaa kokonaisvaltaisesti autonomisen hermoston kautta, rauhoittaen, voimistaen kehon omia toimintoja ja poistaen kiputiloja.',
  'Mielen hyvinvoinnin tukemisessa autan sinua päästämään irti menneisyyden taakoista ja rauhoittamaan ylikierroksilla käyvää mieltä, jotta arkeen syntyy lisää levollisuutta ja selkeyttä. Kohtaamme lempeästi ja turvallisesti myös sisäisiä haavoja, traumoja sekä rajoittavia pelkoja, jotta ne eivät enää ohjaa elämääsi huomaamatta. Voimme myös tarkastella oppiläksyjä ja niiden purkamista yhdessä.',
  'Olen opiskellut Suomen energiahoitajaksi ja syventänyt osaamistani Juha Korhosen opeissa energian puhdistamisen parissa sekä kehittänyt itseäni ja sisäistä maailmaani käymällä Juhan luomaa Vihkimyspolkua, hänen oppilaansa Pinja Pyykkölän opissa. Lisäksi olen opiskellut Charlie Goldsmithin erittäin tehokkaita mielen- ja kivunhoitotekniikoita.',
  'Vihkimyspolku on oman sisäisen minän kohtaamista, kehittämistä ja eheyttämistä. Monesti ikävät kokemukset ohjaavat meitä, tahtomattamme. Kokemusten eheyttäminen, uskomusten, alitajuisten mallien purkaminen auttaa meitä pysäyttämään sisäisen negatiivisen äänen ja rauhoittamaan mielen.',
  'Koostan hoitoni asiakkaan tarpeen mukaan, käyttäen näitä tekniikoita joko yhdessä tai erikseen, riippuen asiakkaan tarpeesta tai toiveistä. Teen hoitoja lähihoitoina sekä etähoitona.',
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <header className="relative bg-zen-deep text-white">
        <Image
          src="/zenni-hero.jpg"
          alt="Meditoiva valohahmo, chakrat ja lootuksenkukat violetilla taustalla"
          width={1408}
          height={768}
          priority
          sizes="100vw"
          className="w-full h-auto max-h-[70vh] object-cover"
        />
        <div className="px-4 py-8 sm:py-10 text-center space-y-5">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide">
            Hoitohuone Zen&apos;ni
          </h1>
          <p className="text-lg text-white/80">
            Energiahoitoa Lappeenrannassa ja etänä
          </p>
          <a
            href="#ajanvaraus"
            className="block sm:inline-block w-full sm:w-auto max-w-sm mx-auto px-10 py-4 rounded-xl bg-white text-zen-deep font-semibold text-lg hover:bg-zen-soft transition-colors"
          >
            Varaa aika
          </a>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Intro */}
        <section className="py-12 sm:py-16 space-y-5 text-[17px] leading-relaxed">
          {intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="font-serif text-2xl sm:text-3xl text-zen pt-4 leading-snug">
            Lämpimästi tervetuloa hoitoon pysähtymään itsesi äärelle ja löytämään
            uutta tasapainoa arkeesi.
          </p>
        </section>

        {/* Prices */}
        <section id="hinnasto" className="py-12 border-t border-zen-soft space-y-6">
          <h2 className="font-serif text-4xl font-semibold text-zen-deep">Hinnasto</h2>
          <ul className="space-y-3">
            {services.map((s) => (
              <li
                key={s.name}
                className="rounded-xl bg-white border border-zen-soft p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3 className="font-semibold text-zen-deep">{s.name}</h3>
                  <p className="text-sm text-foreground/70">{s.duration} · {s.note}</p>
                </div>
                <span className="font-semibold text-lg text-zen-deep whitespace-nowrap">
                  {s.price}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Booking: wider than the text column so the widget has room on desktop */}
      <section id="ajanvaraus" className="py-12 border-t border-zen-soft scroll-mt-4">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-4">
          <h2 className="font-serif text-4xl font-semibold text-zen-deep">Ajanvaraus</h2>
          <p className="text-foreground/80">
            Valitse hoito ja sopiva aika alta.
          </p>
        </div>
        {/* Edge-to-edge on phones, card on larger screens. Fixed height: Vello does not report its content height. */}
        <div className="mt-6 sm:max-w-3xl sm:mx-auto sm:px-6">
          <iframe
            src={bookingEmbedUrl}
            title="Ajanvaraus - Vello"
            loading="lazy"
            className="w-full h-[85dvh] min-h-[560px] max-h-[900px] bg-white sm:rounded-xl sm:border sm:border-zen-soft"
          />
        </div>
        <p className="max-w-3xl mx-auto px-4 sm:px-6 mt-4 text-sm text-foreground/70">
          Eikö varaus aukea?{' '}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zen underline underline-offset-4"
          >
            Avaa ajanvaraus omaan ikkunaan
          </a>
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-zen-deep text-white/80 text-center px-4 py-10 space-y-1 text-sm">
        <p className="font-serif text-xl text-white">Hoitohuone Zen&apos;ni</p>
        <p>Jenni Huttunen</p>
        <p>Salpapuistonkatu 7, Lappeenranta</p>
        <p>
          <a href="tel:+358408018707" className="underline underline-offset-4">
            040 801 8707
          </a>
        </p>
      </footer>
    </main>
  );
}
