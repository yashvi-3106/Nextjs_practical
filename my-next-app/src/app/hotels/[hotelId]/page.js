import Link from "next/link";

const hotels = [
  { id: "1", name: "TGB", city: "Delhi" },
  { id: "2", name: "Lotus", city: "Goa" }
];

export default function HotelDetails({ params }) {
  const hotel = hotels.find((h) => h.id === params.hotelId);

  if (!hotel) {
    return <p className="p-6">Hotel not found 😢</p>;
  }

  return (
    <main className="p-6">
      <Link href="/hotels" className="text-blue-500 underline">← Back to list</Link>
      <h1 className="text-3xl font-bold mt-3">{hotel.name}</h1>
      <p className="text-gray-600">{hotel.city}</p>
      <p className="mt-2">⭐ {hotel.rating}</p>
      <p className="mt-4">{hotel.desc}</p>
    </main>
  );
}
