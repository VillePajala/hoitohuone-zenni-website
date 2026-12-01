// Business identification required on a business website (name, contact details, Y-tunnus).
// Y-tunnus from Jenni's Vello account (sole trader, not in PRH open data).
const BUSINESS_ID = '3306306-7'; // Jenni Huttunen Tmi, from her Vello company details

export default function Footer() {
  return (
    <footer className="mt-16 pt-8 border-t border-gray-200 text-sm text-gray-600 space-y-1">
      <p className="font-serif text-lg text-zen-deep">Hoitohuone Zen&apos;ni</p>
      <p>Jenni Huttunen Tmi</p>
      <p>Salpapuistonkatu 7, 53850 Lappeenranta</p>
      <p>
        <a href="tel:+358408018707" className="hover:underline">040 801 8707</a>
        {' · '}
        <a href="mailto:hoitohuonezenni@gmail.com" className="hover:underline">hoitohuonezenni@gmail.com</a>
      </p>
      {BUSINESS_ID && <p>Y-tunnus: {BUSINESS_ID}</p>}
    </footer>
  );
}
