
import React from "react";
import {Poppins} from "next/font/google";
import RoomCarousel from "@/components/Carousel/RoomCarousel/RoomCarousel";
import { fetchRoomsDetail } from "@/lib/action/room";
import { MdOutlineCleaningServices } from "react-icons/md";
import { LiaFireExtinguisherSolid } from "react-icons/lia";
import { GiSmokeBomb } from "react-icons/gi";
import { AiOutlineMedicineBox } from "react-icons/ai";
import Slideshow from "@/components/(Pages)/RoomSection/Slideshow";



const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const page = async ({ params }: { params: { id: string } }) => {

  const room = await fetchRoomsDetail(params.id as string);


  if (!room) {
    return <div>Room not found</div>;
  }

  const images = room.images.map((i: { id: number, image: string }) => (
    i.image
  ));

  return (
    <>
      <div className="sm:py-12 py-6 lg:px-40 md:px-20 sm:px-16 px-10 flex flex-col sm:gap-10 gap-6 items-center justify-center">
        <h2
          className={`sm:my-4 my-2 lg:text-4xl sm:text-3xl text-xl font-semibold text-primary  lg:justify-self-start `}
        >
          {room.name}
        </h2>
        <div className={`flex gap-2 lg:justify-start`}>

          <span className="bg-primary text-primary-foreground  uppercase font-bold text-xspy-1 px-2 rounded flex">{room.type.name}</span>
          {room.is_featured && <span className="bg-primary text-primary-foreground  uppercase font-bold text-xspy-1 px-2 rounded flex">{"Premium"}</span>}
        </div>
        <div>
          <p className={`my-2 lg:text-4xl sm:text-3xl text-xl font-semibold ${poppins.className}`}>${room.discount} <span className="text-lg line-through">${room.price}</span></p>
        </div>



        <div className="grid  items-stretch sm:gap-6 gap-2 w-full sm:mb-6 h-[80vh] ">

          <div className="lg:h-full h-[60vh] lg:block hidden">
            <Slideshow images={images} height="100%" />
          </div>
          <div className="lg:hidden block h-[60vh]">
            <Slideshow images={images} height="100%" />
          </div>
        </div>
        <article className="gap-10 px-3 md:grid md:grid-cols-12">
          <div className="md:col-span-8 md:w-full">
            {/* Hotel information */}
            <article>

              <aside className="mb-11">

                <h2 className="mb-2 text-3xl font-bold">Description</h2>
                <div
                  className={`
                 "lg:justify-start lg:items-start lg:text-left"
            custom-paragraph mt-4 flex flex-col items-start justify-start sm:gap-4 gap-2`}
                >
                  <p>Dimension : {room.dimension}</p>
                  <p>Bed : {room.number_of_beds}</p>
                  <p>{room.description}</p>
                  <p>{room.special_note}</p>
                </div>
              </aside>
              <aside className="mb-11">
                <h2 className="mb-2 text-3xl font-bold">Offered Amenities</h2>
                <div
                  className={`${poppins.className} mt-4 text-sm font-medium flex flex-wrap gap-3`}
                >
                  {room.offered_amenities.map((feature: any, index: number) => (
                    <div key={index} className="flex items-center gap-1">
                      <img src={feature.icon} alt={feature.name} className="w-auto h-5" /><p>{feature.name}</p>
                    </div>
                  ))}

                </div>
              </aside>
              <aside className="mb-11">
                <h2 className="mb-2 text-3xl font-bold">Safety And Higiene</h2>
                <div className="grid grid-cols-2">
                  <figcaption className="my-1 flex items-center md:my-0">
                    <MdOutlineCleaningServices />
                    <p className="ml-2 text-xs md:text-base">Daily Cleaning</p>
                  </figcaption>
                  <figcaption className="my-1 flex items-center md:my-0">
                    <LiaFireExtinguisherSolid />
                    <p className="ml-2 text-xs md:text-base">
                      Fire Extinguishers
                    </p>
                  </figcaption>
                  <figcaption className="my-1 flex items-center md:my-0">
                    <AiOutlineMedicineBox />
                    <p className="ml-2 text-xs md:text-base">
                      Disinfections and Sterilizations
                    </p>
                  </figcaption>
                  <figcaption className="my-1 flex items-center md:my-0">
                    <GiSmokeBomb />
                    <p className="ml-2 text-xs md:text-base">Smoke Detectors</p>
                  </figcaption>
                </div>
              </aside>


            </article>
          </div>
          {/* Book room check */}
          <div className="sticky top-10 h-fit overflow-visible rounded-xl shadow-lg dark:shadow dark:shadow-white md:col-span-4">
            {/* <BookRoomCheck
              price={room.price}
              discount={room.discount}
              specialNote={room.specialNote}
              checkinDate={checkinDate}
              setCheckinDate={setCheckinDate}
              checkoutDate={checkoutDate}
              setCheckoutDate={setCheckoutDate}
              calcMinCheckoutDate={calcMinCheckoutDate}
              adults={adults}
              setAdults={setAdults}
              childrens={childrens}
              setChildrens={setChildrens}
              isBooked={room.isBooked}
              handleBookNowClick={handleBookNowClick}
            /> */}
          </div>
        </article>
        <div>
          <h3
            className={`${poppins.className} sm:text-4xl text-2xl font-bold text-center sm:my-12 my-6 mb-0`}
          >
            Other Rooms
          </h3>

          <div className="sm:px-0 px-6">
            <RoomCarousel currentRoomId={room.id} />
          </div>
        </div>
      </div>











      {/*Other rooms*/}





    </>



  );
};

export default page;


// "use client";

// import Image from "next/image";
// import { useState } from "react";
// import { AiOutlineMedicineBox } from "react-icons/ai";
// import { GiSmokeBomb } from "react-icons/gi";
// import { LiaFireExtinguisherSolid } from "react-icons/lia";
// import { MdOutlineCleaningServices } from "react-icons/md";



// // import { HotelPhotoGallery } from "@/components/Sections/HotelPhotoGallery/HotelPhotoGallery";
// // import { HotelPhotoGallery } from "@/components/Sections/HotelPhotoGallery/HotelPhotoGallery";
// // import { RoomReview } from "@/components/Sections/RoomReview/RoomReview";
// // import { getRoom } from "@/libs/apis";
// // import { getStripe } from "@/libs/stripe";

// // import { getStripe } from "@/libs/stripe";

// // import LoadingSpinner from "../../loading";

// export default function RoomDetails(props: { params: { slug: string } }) {
//   const {
//     params: { slug },
//   } = props;

//   const [checkinDate, setCheckinDate] = useState<Date | null>(null);
//   const [checkoutDate, setCheckoutDate] = useState<Date | null>(null);
//   const [adults, setAdults] = useState(1);
//   const [childrens, setChildrens] = useState(0);

//   const fetchRoom = async () => getRoom(slug);

//   const { data: room, error, isLoading } = useSWR("/api/room", fetchRoom);

//   console.log("room", room);
//   console.log("slug", error);

//   if (error) throw new Error("Cannot fetch data");
//   if (typeof room === "undefined" && !isLoading)
//     throw new Error("Cannot fetch data");

//   if (!room) return <LoadingSpinner />;

//   const calcMinCheckoutDate = () => {
//     if (checkinDate) {
//       const nextDay = new Date(checkinDate);
//       nextDay.setDate(nextDay.getDate() + 1);
//       return nextDay;
//     }
//     return null;
//   };

//   const handleBookNowClick = async () => {
//     if (!checkinDate || !checkoutDate)
//       return toast.error("Please provide checkin / checkout date");

//     if (checkinDate > checkoutDate)
//       return toast.error("Please choose a valid checkin period");

//     const numberOfDays = calcNumberOfDays();

//     const hotelRoomSlug = room.slug.current;

//     // Integrate Stripe
//     const stripe = await getStripe();

//     try {
//       const { data: stripeSession } = await axios.post("/api/stripe", {
//         checkinDate,
//         checkoutDate,
//         adults,
//         children: childrens,
//         numberOfDays,
//         hotelRoomSlug,
//       });

//       if (stripe) {
//         const result = await stripe.redirectToCheckout({
//           sessionId: stripeSession.id,
//         });

//         if (result.error) {
//           toast.error("Payment Failed");
//         }
//       }
//     } catch (error) {
//       console.log("Error: ", error);
//       toast.error("An error occured");
//     }
//   };

//   const calcNumberOfDays = () => {
//     if (!checkinDate || !checkoutDate) return;
//     const timeDiff = checkoutDate.getTime() - checkinDate.getTime();
//     const numberOfDays = Math.ceil(timeDiff / (24 * 60 * 60 * 1000));
//     return numberOfDays;
//   };

//   return (
//     <section>
//       <HotelPhotoGallery photos={room.images} />
//       <section className="container mx-auto mt-20">
//         <article className="gap-10 px-3 md:grid md:grid-cols-12">
//           <div className="md:col-span-8 md:w-full">
//             {/* Hotel information */}
//             <article>
//               <h2 className="text-left text-lg font-bold md:text-2xl">
//                 {room.name} ({room.dimension})
//               </h2>
//               <aside className="my-11 flex">
//                 {room.offered_amenities.map(amenity => (
//                   <figcaption
//                     key={amenity.id}
//                     className="mr-3 grid h-20 w-fit place-content-center rounded-lg bg-[#eff0f2] px-2 text-center dark:bg-gray-800 md:h-40 md:w-44 md:px-0"
//                   >
//                     <Image
//                       src={amenity.icon}
//                       alt={amenity.name}
//                       width={50}
//                       height={50}
//                       className="h-10 w-10 md:h-20 md:w-20"
//                     />
//                     <p className="pt-3 text-xs md:text-base">{amenity.name}</p>
//                   </figcaption>
//                 ))}
//               </aside>
//               <aside className="mb-11">
//                 <h2 className="mb-2 text-3xl font-bold">Description</h2>
//                 <p>{room.description}</p>
//               </aside>
//               <aside className="mb-11">
//                 <h2 className="mb-2 text-3xl font-bold">Offered Amenities</h2>
//                 <div className="grid grid-cols-2">
//                   {room.offered_amenities?.map(amenity => (
//                     <figcaption
//                       key={amenity.id}
//                       className="my-1 flex items-center md:my-0"
//                     >
//                       <Image
//                         src={amenity.icon}
//                         alt={amenity.name}
//                         width={50}
//                         height={50}
//                         className="h-10 w-10 md:h-20 md:w-20"
//                       />
//                       <p className="ml-2 text-xs md:text-base">
//                         {amenity.name}
//                       </p>
//                     </figcaption>
//                   ))}
//                 </div>
//               </aside>
//               <aside className="mb-11">
//                 <h2 className="mb-2 text-3xl font-bold">Safety And Higiene</h2>
//                 <div className="grid grid-cols-2">
//                   <figcaption className="my-1 flex items-center md:my-0">
//                     <MdOutlineCleaningServices />
//                     <p className="ml-2 text-xs md:text-base">Daily Cleaning</p>
//                   </figcaption>
//                   <figcaption className="my-1 flex items-center md:my-0">
//                     <LiaFireExtinguisherSolid />
//                     <p className="ml-2 text-xs md:text-base">
//                       Fire Extinguishers
//                     </p>
//                   </figcaption>
//                   <figcaption className="my-1 flex items-center md:my-0">
//                     <AiOutlineMedicineBox />
//                     <p className="ml-2 text-xs md:text-base">
//                       Disinfections and Sterilizations
//                     </p>
//                   </figcaption>
//                   <figcaption className="my-1 flex items-center md:my-0">
//                     <GiSmokeBomb />
//                     <p className="ml-2 text-xs md:text-base">Smoke Detectors</p>
//                   </figcaption>
//                 </div>
//               </aside>
//               {/* Reviews */}
//               <aside className="rounded-lg p-6 shadow dark:shadow-white">
//                 <div className="mb-4 items-center">
//                   <p className="font-semibold md:text-lg">Customer Reviews</p>
//                 </div>
//                 <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                   {/* Reviews */}
//                   {/* <RoomReview roomId={room.id} /> */}
//                 </div>
//               </aside>
//             </article>
//           </div>
//           {/* Book room check */}
//           <div className="sticky top-10 h-fit overflow-visible rounded-xl shadow-lg dark:shadow dark:shadow-white md:col-span-4">
//             <BookRoomCheck
//               price={room.price}
//               discount={room.discount}
//               specialNote={room.specialNote}
//               checkinDate={checkinDate}
//               setCheckinDate={setCheckinDate}
//               checkoutDate={checkoutDate}
//               setCheckoutDate={setCheckoutDate}
//               calcMinCheckoutDate={calcMinCheckoutDate}
//               adults={adults}
//               setAdults={setAdults}
//               childrens={childrens}
//               setChildrens={setChildrens}
//               isBooked={room.isBooked}
//               handleBookNowClick={handleBookNowClick}
//             />
//           </div>
//         </article>
//       </section>
//     </section>
//   );
// }
