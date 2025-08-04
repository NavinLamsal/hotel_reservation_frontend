import { fetchFeaturedRooms } from "@/lib/action/room";
import RoomCard from "./RoomCard";
import { Imperial_Script, Montserrat, Red_Hat_Display } from "next/font/google";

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

export default async function FeaturedRoom() {
const room = await fetchFeaturedRooms();

if (!room) {
  return null;
}
  return (
    <div>
      <div className="flex flex-col sm:gap-16 gap-7 items-center justify-center sm:my-16 my-10 px-8">
        <div className="flex flex-col items-center justify-center gap-2">
          <h2 className={`${imperialScript.className} custom-h2`}>Our Prize Assets</h2>
          <p className={`${montserrat.className} custom-text`}>
            
          </p>
        </div>
        
          <RoomCard
           
            {...room}
            icon={room.number_of_beds === 1 ? "/assets/images/icons/double-bed.png" : "/assets/images/icons/double-bed.png"}
            orientation={"left"}
          />
       
      </div>
      {/* <RoomModal
        room={selectedRoom}
        isOpen={!!selectedRoom}
        onClose={handleCloseModal}
      /> */}
    </div>
  );
}
