import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'BodyMind energiahoito',
  description: 'Mitä on BodyMind-energiahoito? Lähihoito Lappeenrannassa tai etähoito kotoa käsin.',
  alternates: { canonical: '/bodymind' },
};

// Facts checked 2026-12-01 against suomenenergiahoitajat.fi (the method's developer).
// Removed unsupported claims: "noin 30 tekniikkaa", "kehitettiin 2011" (2011 = teaching start),
// "seitsemän kurssia", "yli 40 hoitomuotoa", "lääketieteen ammattilaisten kiinnostus", "erinomaisia tuloksia".

// Condition list (masennus, ahdistus, traumat...) reads as health claims about illnesses.
// Disabled until Jenni decides the wording. Set to true to show it again.
const SHOW_CONDITION_LIST = false;

export default function BodyMindPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-zen-deep leading-tight">
          BodyMind Energy Balancing Method
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Suomalainen kokonaisvaltainen energiahoitomenetelmä
        </p>
      </section>

      <section className="space-y-6 pt-8 border-t border-gray-200">
        <h2 className="font-serif text-3xl font-semibold text-zen-deep">
          Mitä on BodyMind?
        </h2>
        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            BodyMind Energy Balancing Method on Suomen Energiahoitajien kehittämä
            energiahoitomenetelmä, joka yhdistää useita eri tekniikoita kattavaksi
            hoitokokonaisuudeksi. Menetelmää on opetettu vuodesta 2011.
          </p>
          <p>
            Toisin kuin monet yksittäiseen tekniikkaan perustuvat hoitomuodot,
            BodyMind tarjoaa hoitajalle laajan työkalupakin, jonka avulla hoito
            voidaan koota yksilöllisesti kunkin asiakkaan tilanteen mukaan.
          </p>
        </div>
      </section>

      <section className="space-y-6 pt-8 border-t border-gray-200">
        <h2 className="font-serif text-3xl font-semibold text-zen-deep">
          Kokonaisvaltainen lähestymistapa
        </h2>

        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            BodyMind on kokonaisvaltainen energiahoito, jossa huomioidaan sekä
            fyysinen, energeettinen että emotionaalinen taso. Hoito alkaa yleensä
            asentovirheiden mittauksella ja energeettisellä jäsenkorjauksella, minkä
            jälkeen jatketaan asiakkaan tarpeen mukaan muilla tekniikoilla.
          </p>
          <p>
            Ennen oman menetelmänsä luomista sen kehittäjät tutustuivat moniin
            olemassa oleviin hoitomuotoihin, kuten Reikiin, Body Codeen ja Emotion
            Codeen, EFT:hen, Energy Medicineen, hypnoosiin ja Pranic healingiin.
            Menetelmä on jatkuvasti kehittyvä kokonaisuus.
          </p>
        </div>
      </section>

      {SHOW_CONDITION_LIST && (
        <section className="space-y-6 pt-8 border-t border-gray-200">
          <h2 className="font-serif text-3xl font-semibold text-zen-deep">
            Mitä BodyMind voi hoitaa?
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              BodyMind-menetelmän on raportoitu auttavan monenlaisiin oireisiin ja
              haasteisiin:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Alaselkäkivut ja muut kivut</li>
              <li>Unihäiriöt</li>
              <li>Kaamosmasennus</li>
              <li>Ahdistus ja masennus</li>
              <li>Stressiin liittyvät oireet</li>
              <li>Emotionaaliset traumat</li>
              <li>Yleinen hyvinvoinnin tukeminen</li>
            </ul>
          </div>
        </section>
      )}

      <section className="space-y-6 pt-8 border-t border-gray-200">
        <h2 className="font-serif text-3xl font-semibold text-zen-deep">
          Koulutus ja taustat
        </h2>
        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            Menetelmää opetetaan Suomen Energiahoitajien kursseilla. Jenni Huttunen
            on kouluttautunut Suomen energiahoitajaksi.
          </p>
          <p>
            Lisätietoja BodyMind-menetelmästä löydät{' '}
            <a
              href="https://suomenenergiahoitajat.fi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zen underline underline-offset-4"
            >
              Suomen Energiahoitajat Oy:n verkkosivuilta
            </a>
            .
          </p>
        </div>
      </section>

      <section className="pt-8 border-t border-gray-200">
        <div className="bg-zen-soft rounded-lg p-8 text-center space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-zen-deep">
            Kiinnostuitko BodyMind-hoidosta?
          </h2>
          <p className="text-gray-700">
            Varaa aika BodyMind-hoitoon
          </p>
          <Link
            href="/ajanvaraus#varaa"
            className="block sm:inline-block text-center px-8 py-4 bg-zen-deep text-white rounded-lg hover:bg-zen transition-colors font-medium"
          >
            Varaa aika
          </Link>
        </div>
      </section>
    </div>
  );
}
