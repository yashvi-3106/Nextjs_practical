import { NextResponse } from "next/server";

let bookings = [
  { id: "1", name: "Yashvi", date: "2025-11-12", seats: 2 },
  { id: "2", name: "Harshil", date: "2025-11-15", seats: 4 },
];

export async function GET(_req, { params }) {
  const booking = bookings.find((b) => b.id === params.bookingId);

  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  return NextResponse.json(booking);
}

export async function DELETE(_req, { params }) {
  const index = bookings.findIndex((b) => b.id === params.bookingId);

  if (index === -1) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  const removed = bookings.splice(index, 1)[0];
  return NextResponse.json({ message: "Booking deleted", booking: removed });
}
