"use client";

import { useEffect, useState } from "react";

interface Room {
  id: number;
  roomNumber: string;
  type: string;
  capacity: number;
  price: string;
  amenities: string[];
}

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    const fetchRooms = async () => {
      const response = await fetch("/api/rooms");
      const data = await response.json();
      setRooms(data.rooms);
    };

    fetchRooms();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold">Rooms</h1>
      <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <div key={room.id} className="p-4 bg-white rounded shadow-md">
            <h2 className="text-lg font-bold">{room.roomNumber}</h2>
            <p>{room.type}</p>
            <p>Capacity: {room.capacity}</p>
            <p>Price: ${room.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
