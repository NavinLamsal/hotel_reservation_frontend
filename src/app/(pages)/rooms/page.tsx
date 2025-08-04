import RoomAndSuites from "@/components/(Pages)/RoomSection/RoomAndSuites";
import { fetchRooms } from "@/lib/action/room";
import React from "react";

const page = async() => {
  const data = await fetchRooms();

  

  return (
    <div className="">
      <RoomAndSuites  data={data}/>
    </div>
  );
};

export default page;
