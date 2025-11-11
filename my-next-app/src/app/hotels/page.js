// app/hotels/page.js
import Link from "next/link";

const hotels = [
  { id: "1", name: "TGB", city: "Delhi" },
  { id: "2", name: "Lotus", city: "Goa" }
];

export default function HotelsPage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">🏨 Hotels</h1>
      <ul className="space-y-3">
        {hotels.map((hotel) => (
          <li key={hotel.id} className="border p-3 rounded">
            <Link href={`/hotels/${hotel.id}`}>
              <span className="font-semibold">{hotel.name}</span> – {hotel.city}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
