"use client";

import { useEffect, useState } from "react";

interface Booking {
  id: number;
  userId: number;
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  totalPrice: string;
  status: string;
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const response = await fetch("/api/bookings");
      const data = await response.json();
      setBookings(data.bookings);
    };

    fetchBookings();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold">Bookings</h1>
      <div className="mt-4">
        <table className="w-full text-left table-auto">
          <thead>
            <tr>
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">User ID</th>
              <th className="px-4 py-2">Room ID</th>
              <th className="px-4 py-2">Check-in</th>
              <th className="px-4 py-2">Check-out</th>
              <th className="px-4 py-2">Total Price</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="px-4 py-2 border">{booking.id}</td>
                <td className="px-4 py-2 border">{booking.userId}</td>
                <td className="px-4 py-2 border">{booking.roomId}</td>
                <td className="px-4 py-2 border">{booking.checkInDate}</td>
                <td className="px-4 py-2 border">{booking.checkOutDate}</td>
                <td className="px-4 py-2 border">${booking.totalPrice}</td>
                <td className="px-4 py-2 border">{booking.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
