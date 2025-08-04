"use client";

import RoomCard from "./RoomCard";
import { Imperial_Script, Montserrat, Red_Hat_Display } from "next/font/google";
import { useState } from "react";
import Link from "next/link";

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const imperialScript = Imperial_Script({
  weight: ["400"],
  subsets: ["latin"],
});

const red_hat_display = Red_Hat_Display({
  weight: ["400"],
  subsets: ["latin"],
});

export default function RoomsPage({data}:{data:{data:Room[], meta:any}}) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  
  const handleRoomClick = (rooms: Room) => {
    setSelectedRoom(rooms);
  };

  const handleCloseModal = () => {
    setSelectedRoom(null);
  };


  return (
    <div>
      <div
        className="bg-cover bg-center h-screen flex flex-col justify-center items-center "
        style={{
          backgroundImage: "url('/assets/images/rooms/frontDoorViewEdit.jpg')",
        }}
      >
        <p
          className={`${imperialScript.className} font-semibold sm:text-6xl text-4xl text-white text-center mt-24`}
        >
          Serene escapes
          <br /> with <br /> Opulent comfort
        </p>
        <Link
          href={"/booking"}
          className={`${red_hat_display.className} custom-button`}
        >
          Book Now
        </Link>
      </div>
      <div className="flex flex-col sm:gap-16 gap-7 items-center justify-center sm:my-16 my-10 px-8">
        <div className="flex flex-col items-center justify-center gap-2">
          <h2 className={`${imperialScript.className} custom-h2`}>Our Rooms</h2>
          <p className={`${montserrat.className} custom-text`}>
            Elegant and Sophisticated Retreats
          </p>
        </div>
        {data.data.map((room: any, index) => (
          <RoomCard
            key={index}
            {...room}
            icon={room.number_of_beds === 1 ? "/assets/images/icons/double-bed.png" : "/assets/images/icons/double-bed.png"}
            orientation={index % 2 === 0 ? "left" : "right"}
            onDetailsClick={() => handleRoomClick(room)}
          />
        ))}
      </div>
      {/* <RoomModal
        room={selectedRoom}
        isOpen={!!selectedRoom}
        onClose={handleCloseModal}
      /> */}
    </div>
  );
}
