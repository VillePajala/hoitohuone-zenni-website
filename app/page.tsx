import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// Structured data so Google can show the business details (address, phone) in results.
const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HealthAndBeautyBusiness',
  name: "Hoitohuone Zen'ni",
  description: 'Kokonaisvaltaista hyvinvointia keholle ja mielelle',
  url: 'https://hoitohuonezenni.com',
  image: 'https://hoitohuonezenni.com/zenni-hero.jpg',
  telephone: '+358408018707',
  email: 'hoitohuonezenni@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Salpapuistonkatu 7',
    postalCode: '53850',
    addressLocality: 'Lappeenranta',
    addressCountry: 'FI',
  },
  founder: { '@type': 'Person', name: 'Jenni Huttunen' },
};

const intro = [
  'Olen Jenni Huttunen, kokonaisvaltaisen hyvinvoinnin ohjaaja ja auttaja, energiahoitaja. Minulla on aito halu auttaa ihmisiä voimaan paremmin sekä kehon että mielen tasolla. Minulle on erityisen tärkeää kiireetön läsnäolo, lempeä arjen tuki sekä turvallisen ja hyväksyvän tilan luominen, jossa jokainen saa tulla kohdatuksi juuri omana itsenään.',
  'Hoidoissani yhdistän monipuolista osaamistani yksilöllisesti juuri sinun tilanteeseesi sopivaksi. Teen energeettistä jäsenkorjausta ja kivunhoitoa, joilla tasapainotamme kehon energiavirtauksia sekä helpotamme fyysisiä kiputiloja ja jännityksiä hellävaraisesti. Huomioin aina keholliset vaivat ja mielen yhteyden osana kokonaisuutta, sillä tunnekuormat ja käsittelemättömät asiat heijastuvat usein myös fyysisenä oireiluna. Jäsenkorjaus auttaa kehon liikkuvuuden parantamisessa, virheasentojen purkamisessa sekä kehon omien paranemisprosessien aktivoinnissa. Lisäksi hoidossa avataan ja puhdistetaan myös energiakeho ja sitä kautta aktivoidaan myös esimerkiksi sisäelinten toimintaa. Hoito vaikuttaa kokonaisvaltaisesti autonomisen hermoston kautta, rauhoittaen, voimistaen kehon omia toimintoja ja poistaen kiputiloja.',
  'Mielen hyvinvoinnin tukemisessa autan sinua päästämään irti menneisyyden taakoista ja rauhoittamaan ylikierroksilla käyvää mieltä, jotta arkeen syntyy lisää levollisuutta ja selkeyttä. Kohtaamme lempeästi ja turvallisesti myös sisäisiä haavoja, traumoja sekä rajoittavia pelkoja, jotta ne eivät enää ohjaa elämääsi huomaamatta. Voimme myös tarkastella oppiläksyjä ja niiden purkamista yhdessä.',
  <>
    Olen opiskellut{' '}
    <a
      href="https://suomenenergiahoitajat.fi/hoitajalista/?search=Huttunen&city=&country="
      target="_blank"
      rel="noopener noreferrer"
      className="text-zen underline underline-offset-4"
    >
      Suomen energiahoitajaksi
    </a>
    {' '}ja syventänyt osaamistani Juha Korhosen opeissa energian puhdistamisen parissa sekä kehittänyt itseäni ja sisäistä maailmaani käymällä Juhan luomaa Vihkimyspolkua, hänen oppilaansa Pinja Pyykkölän opissa. Lisäksi olen opiskellut Charlie Goldsmithin erittäin tehokkaita mielen- ja kivunhoitotekniikoita.
  </>,
  'Vihkimyspolku on oman sisäisen minän kohtaamista, kehittämistä ja eheyttämistä. Monesti ikävät kokemukset ohjaavat meitä, tahtomattamme. Kokemusten eheyttäminen, uskomusten, alitajuisten mallien purkaminen auttaa meitä pysäyttämään sisäisen negatiivisen äänen ja rauhoittamaan mielen.',
  'Koostan hoitoni asiakkaan tarpeen mukaan, käyttäen näitä tekniikoita joko yhdessä tai erikseen, riippuen asiakkaan tarpeesta tai toiveistä. Teen hoitoja lähihoitoina sekä etähoitona.',
];

const ctaClass =
  'block sm:inline-block text-center px-8 py-4 bg-zen-deep text-white rounded-lg hover:bg-zen transition-colors font-medium';

export default function Home() {
  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
      {/* Hero image, full bleed inside the content column */}
      <div className="-mx-6 lg:-mx-12 -mt-12 lg:-mt-16 bg-zen-deep">
        <Image
          src="/zenni-hero.jpg"
          alt="Meditoiva valohahmo, chakrat ja lootuksenkukat violetilla taustalla"
          width={1408}
          height={768}
          priority
          sizes="(min-width: 1024px) 896px, 100vw"
          className="w-full h-auto"
        />
      </div>

      <section className="space-y-6">
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-zen-deep leading-tight">
          Hoitohuone Zen&apos;ni
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Kokonaisvaltaista hyvinvointia keholle ja mielelle
        </p>
        <Link href="/ajanvaraus" className={ctaClass}>
          Varaa aika
        </Link>
      </section>

      <section className="space-y-5 pt-8 border-t border-gray-200 text-gray-700 text-[17px] leading-relaxed">
        {intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="font-serif text-2xl lg:text-3xl text-zen pt-4 leading-snug">
          Lämpimästi tervetuloa hoitoon pysähtymään itsesi äärelle ja löytämään
          uutta tasapainoa arkeesi.
        </p>
      </section>

      <section className="pt-8 border-t border-gray-200">
        <Link href="/ajanvaraus" className={ctaClass}>
          Katso hinnasto ja varaa aika
        </Link>
      </section>
    </div>
  );
}
