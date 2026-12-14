'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

// Prices mirror Vello (vello.fi/hoitohuonezenni). Update both when prices change.
// Service ids come from Vello's public page (data-source / service= in its links).
const services = [
  {
    id: '3c2dec0f-bd2b-48db-a455-be0ea4c50b65',
    name: 'BodyMind energiahoito',
    duration: '1 h 15 min',
    price: '60 €',
    note: 'Lähihoito Lappeenrannassa',
  },
  {
    id: '34b3f7b1-0e90-45e7-8725-60c96556f63c',
    name: 'BodyMind energiahoito, etähoito',
    duration: '1 h',
    price: '60 €',
    note: 'Hoito etänä, kotoa käsin',
  },
  {
    id: 'abf93cb3-e6db-48eb-aaf3-1278f302e68b',
    name: 'Konsultaatio',
    duration: '1 h 15 min',
    price: '60 €',
    note: 'Esim. tunnepuolen haasteet, pelot, stressi, unettomuus ja ahdistus',
  },
];

const VELLO_BASE = 'https://booking.vello.fi/hoitohuonezenni';
const OFFICE_ID = '0ad83a98-1f61-4c99-99e9-e818fbcfe981';

// &embed = Vello's own embed mode. With services= the widget opens straight at that treatment.
function embedUrl(serviceId: string | null) {
  const params = new URLSearchParams({ lang: 'fi', office: OFFICE_ID });
  if (serviceId) params.set('services', serviceId);
  return `${VELLO_BASE}?${params.toString()}&embed`;
}

export default function BookingSection() {
  // `frame` drives the iframe src (changes only on card clicks; `n` forces a reload when the same card is clicked again).
  // `selected` is just the highlighted card / label, cleared when the visitor leaves the treatment inside Vello.
  const [frame, setFrame] = useState<{ id: string | null; n: number }>({ id: null, n: 0 });
  const [selected, setSelected] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const bookingRef = useRef<HTMLDivElement>(null);

  // Vello posts cleanUrl when its own "Näytä kaikki hoidot" drops the preselected service,
  // and goToOfficePage when the visitor goes back past the treatment step.
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== 'https://booking.vello.fi') return;
      if (e.data?.key === 'cleanUrl' || e.data?.key === 'goToOfficePage') setSelected(null);
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  function choose(id: string) {
    setSelected(id);
    setLoaded(false);
    setFrame((f) => ({ id, n: f.n + 1 }));
    bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const selectedService = services.find((s) => s.id === selected);

  return (
    <>
      <section className="space-y-6 pt-8 border-t border-gray-200">
        <h2 className="font-serif text-3xl font-semibold text-zen-deep">Hinnasto</h2>
        <p className="text-gray-700">Valitse hoito, niin pääset suoraan varaamaan aikaa.</p>
        <ul className="space-y-3">
          {services.map((s) => {
            const active = s.id === selected;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => choose(s.id)}
                  aria-pressed={active}
                  className={`w-full text-left rounded-lg border p-5 flex items-center justify-between gap-4 transition-colors ${
                    active
                      ? 'border-zen bg-zen-soft'
                      : 'border-gray-200 bg-white hover:border-zen hover:bg-zen-soft/50'
                  }`}
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold text-gray-900">{s.name}</h3>
                    <p className="text-sm text-gray-600">{s.duration} · {s.note}</p>
                  </div>
                  <div className="text-right shrink-0 space-y-1">
                    <span className="block font-semibold text-lg text-zen-deep">{s.price}</span>
                    <span className="block text-sm font-medium text-zen">Varaa →</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="bg-gray-50 rounded-lg p-5">
          <p className="text-gray-700">
            <strong>Maksutavat:</strong> Käteinen, MobilePay ja korttimaksu (myös lähimaksu)
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 space-y-4">
          <h3 className="font-serif text-2xl font-semibold text-zen-deep">Lahjakortti</h3>
          <Image
            src="/lahjakortti.jpg"
            alt="Hoitohuone Zen'nin lahjakortti"
            width={1344}
            height={756}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="w-full h-auto rounded-md"
          />
        </div>
      </section>

      <section id="varaa" ref={bookingRef} className="pt-8 border-t border-gray-200 space-y-4 scroll-mt-20 lg:scroll-mt-4">
        <h2 className="font-serif text-3xl font-semibold text-zen-deep">Varaa aika</h2>
        {selectedService ? (
          <p className="text-gray-700">
            {/* Vello's widget has its own "Näytä kaikki hoidot" button, so no reset link here. */}
            Valittu hoito: <strong>{selectedService.name}</strong>
          </p>
        ) : (
          <p className="text-gray-700">Valitse hoito ja sopiva aika alta.</p>
        )}
        {/* Edge-to-edge on phones. Fixed height: Vello does not report its content height. */}
        <div className="relative -mx-6 sm:mx-0">
          {!loaded && (
            <p className="absolute inset-x-0 top-16 text-center text-gray-500" aria-live="polite">
              Ladataan ajanvarausta…
            </p>
          )}
          <iframe
            key={frame.n}
            src={embedUrl(frame.id)}
            title="Ajanvaraus - Vello"
            onLoad={() => setLoaded(true)}
            className={`relative w-full h-[85dvh] min-h-[560px] max-h-[900px] sm:rounded-lg sm:border sm:border-gray-200 transition-opacity ${
              loaded ? 'opacity-100 bg-white' : 'opacity-0'
            }`}
          />
        </div>
        <p className="text-sm text-gray-600">
          Eikö varaus aukea?{' '}
          <a
            href={`${VELLO_BASE}?lang=fi`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zen underline underline-offset-4"
          >
            Avaa ajanvaraus omaan ikkunaan
          </a>
        </p>
      </section>
    </>
  );
}
