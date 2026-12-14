import type { Metadata } from 'next';
import BookingSection from './BookingSection';

export const metadata: Metadata = {
  title: 'Hinnasto ja ajanvaraus',
  description: 'BodyMind energiahoito, etähoito ja konsultaatio. Katso hinnat ja varaa aika verkossa.',
  alternates: { canonical: '/ajanvaraus' },
};

// Sections waiting for content (peruutusehdot, FAQ). Set to true when the texts exist.
const SHOW_DRAFT_SECTIONS = false;

export default function BookingPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-zen-deep leading-tight">
          Hinnasto ja ajanvaraus
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Valitse sinulle sopiva hoito ja varaa aika
        </p>
      </section>

      {/* Hinnasto cards + embedded Vello booking. Clicking a card opens the booking at that treatment. */}
      <BookingSection />

      {SHOW_DRAFT_SECTIONS && (
        <>
          <section className="space-y-6 pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-semibold text-gray-900">Peruutusehdot</h2>
            <p className="text-gray-700 leading-relaxed">[Peruutusehdot ja -aikarajat tulevat tähän]</p>
          </section>

          <section className="space-y-6 pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-semibold text-gray-900">Usein kysytyt kysymykset</h2>
            <div className="space-y-6">
              {['Miten valmistaudun hoitoon?', 'Voiko hoitoon tulla raskaana?', 'Kuinka usein hoitoon kannattaa tulla?'].map((q) => (
                <div key={q}>
                  <h3 className="font-semibold text-gray-900 mb-2">{q}</h3>
                  <p className="text-gray-700">[Vastaus tulee tähän]</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
