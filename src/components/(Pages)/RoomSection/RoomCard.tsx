import React from "react";
import Slideshow from "./Slideshow";
import Image from "next/image";
import Link from "next/link";
import { RxDimensions } from "react-icons/rx";
import { LiaSnowflake, LiaLandmarkSolid } from "react-icons/lia";
import { GiSwan, GiForkKnifeSpoon } from "react-icons/gi";
import { IoTvOutline } from "react-icons/io5";
import {
  Barlow_Semi_Condensed,
  Merriweather,
  Montserrat,
  Poppins,
  Red_Hat_Display,
} from "next/font/google";

type RoomCardProps = {
  icon: string;
  title: string;  
  orientation?: "left" | "right";
  id: number;
  name: string;
  slug: string;
  description: string;
  dimension: string;
  price: string;
  discount: string;
  cover_image: string;
  images: {
    id: number;
    image: string;
  }[];
  is_featured: boolean;
  number_of_beds: 1;
  offered_amenities: any;
  special_note: string;
  type: any;
  number_of_rooms: number;
  onDetailsClick?: () => void;
};

const merriWeather = Merriweather({
  weight: ["400"],
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const redhatdisplay = Red_Hat_Display({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const barlow = Barlow_Semi_Condensed({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const RoomCard: React.FC<RoomCardProps> = ({
  icon,
    
  orientation = "left",

  name,
  slug,
  description,
 
  images,
  is_featured,
  
  offered_amenities,
  special_note,
  type,

  onDetailsClick,
}) => {
  const isLeft = orientation === "left";
  console.log(images);
  const features = [
    { icon: <RxDimensions size={20} color="#09aed7" />, text: "40 m²" },
    {
      icon: <LiaSnowflake size={20} color="#09aed7" />,
      text: "Air Conditioning",
    },
    { icon: <GiSwan size={20} color="#09aed7" />, text: "Lake View" },
    {
      icon: <GiForkKnifeSpoon size={20} color="#09aed7" />,
      text: "Breakfast",
    },
    {
      icon: <LiaLandmarkSolid size={20} color="#09aed7" />,
      text: "Landmark View",
    },
    {
      icon: <IoTvOutline size={20} color="#09aed7" />,
      text: "Flat Screen TV",
    },
  ];
  const roomimage= images.map((image) => image.image);
  return (
    <div>
      <div className="grid lg:grid-cols-2 items-stretch sm:gap-6 gap-2 w-full sm:mb-6">
        {isLeft && (
          <div className="lg:h-full h-[60vh] lg:block hidden">
            <Slideshow images={roomimage} height="100%" />
          </div>
        )}
        <div className="lg:hidden block h-[60vh]">
          <Slideshow images={roomimage} height="100%" />
        </div>
        <div className={`justify-self-${isLeft ? "lg:start" : "lg:end"}`}>
          <Image
            src={icon}
            alt="room icon"
            height={75}
            width={75}
            className={`${
              isLeft ? "lg:justify-self-start" : "lg:justify-self-end"
            }`}
          />
          <h2
            className={`${
              merriWeather.className
            } sm:mt-4 mt-2 sm:text-2xl text-xl font-normal text-primary ${
              isLeft ? "lg:justify-self-start" : "lg:justify-self-end"
            }`}
          >
            {name}
          </h2>
          <div className={`flex gap-2 ${isLeft ? "lg:justify-start" : "lg:justify-end"}`}>

          <span className="bg-primary text-primary-foreground  uppercase font-bold text-xspy-1 px-2 rounded flex">{type.name}</span>
          {is_featured && <span className="bg-primary text-primary-foreground  uppercase font-bold text-xspy-1 px-2 rounded flex">{ "Premium"}</span>}
          </div>
          <div
            className={`${poppins.className} mt-4 text-sm font-medium flex flex-wrap gap-3`}
          >
            {offered_amenities.map((feature: any, index: number) => (
              <div key={index} className="flex items-center gap-1">
                <img src={feature.icon} alt={feature.name} className="w-auto h-5"/><p>{feature.name}</p>
              </div>
            ))}

          </div>
          <div
            className={`${redhatdisplay.className} ${
              isLeft
                ? "lg:justify-start lg:items-start lg:text-left"
                : "lg:justify-end lg:items-end lg:text-right"
            } custom-paragraph mt-4 flex flex-col items-start justify-start sm:gap-4 gap-2`}
          >
              <p>{description}</p>
              <p>{special_note}</p>
          </div>
          <div
            className={`flex flex-wrap gap-4 sm:mt-6 mt-4 items-center  ${
              isLeft ? "lg:justify-start" : "lg:justify-end"
            }`}
          >
            <Link
              href={"/booking"}
              className={`${barlow.className} custom-blue-btn`}
            >
              Book Now
            </Link>
            <Link
              href={`/rooms/${slug}`}
              // onClick={onDetailsClick}
              className={`${barlow.className} custom-blue-btn`}
            >
              View More
            </Link>
          </div>
        </div>
        {!isLeft && (
          <div className="lg:h-full h-[60vh] lg:block hidden">
            <Slideshow images={roomimage} height="100%" />
          </div>
        )}
      </div>
    </div>
  );
};

export default RoomCard;
