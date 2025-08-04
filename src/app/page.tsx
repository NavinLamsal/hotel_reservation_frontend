import BlogSection from "@/components/HomePage/Blog_Section/BlogSection";
import GallerySection from "@/components/HomePage/Gallery_Section/GallerySection";
import HotelViewCarousel from "@/components/Carousel/Hotel_View_Carousel/HotelViewCarousel";
import BookingWidget from "@/components/HomePage/Booking_Widget/BookingWidget";
import FeaturedRoom from "@/components/(Pages)/RoomSection/FeatureRoom";
import { fetchGallery } from "@/lib/action/room";
import { Suspense } from "react";
import GoogleLoginButton from "@/components/auth/googleLogin";

export default async function Home() {
  const gallery = await fetchGallery();



  return (
    <div>
      <BookingWidget />
      <div
        className="bg-cover bg-center h-[calc(100vh-7rem)]"
        style={{
          backgroundImage: "url('/assets/images/hotel_view/View/lakeView.jpg')",
          // boxShadow: "30px 30px 10px rgb(26, 26, 240)",
        }}
      ></div>
      <Suspense>

        <GoogleLoginButton />
      </Suspense>
      <FeaturedRoom />
      {gallery && gallery.length > 0 &&
        <>
          <HotelViewCarousel images={gallery.map((item: any) => item.image)} />
          <GallerySection images={gallery.map((item: any) => item.image)} />


        </>
      }

    </div>
  );
}
