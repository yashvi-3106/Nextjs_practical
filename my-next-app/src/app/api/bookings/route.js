import { NextResponse } from "next/server";

let bookings = [
  { id: "1", name: "Yashvi", date: "2025-11-12", seats: 2 },
  { id: "2", name: "Harshil", date: "2025-11-15", seats: 4 },
];

export async function GET() {
  return NextResponse.json(bookings);
}

export async function POST(request) {
  const { name, date, seats } = await request.json();

  if (!name || !date || !seats) {
    return NextResponse.json(
      { error: "name, date, and seats are required" },
      { status: 400 }
    );
  }

  const newBooking = {
    id: crypto.randomUUID(),
    name,
    date,
    seats: Number(seats),
  };

  bookings.push(newBooking);
  return NextResponse.json(newBooking, { status: 201 });
}
