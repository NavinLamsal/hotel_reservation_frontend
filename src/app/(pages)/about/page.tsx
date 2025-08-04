"use client";
import { Imperial_Script, Montserrat, Red_Hat_Display } from "next/font/google";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getAboutUs } from "@/lib/action/room";


const imperialScript = Imperial_Script({
  weight: ["400"],
  subsets: ["latin"],
});

const red_hat_display = Red_Hat_Display({
  weight: ["400"],
  subsets: ["latin"],
});

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const heroData = [
  {
    image: "/assets/images/hotel_view/View/lakeView.jpg",
    title: "Tranquility by the Lake",
  },
  {
    image: "/assets/images/hotel_view/View/beach.jpg",
    title: "Breathtaking Mountain Peaks",
  },
  {
    image: "/assets/images/hotel_view/View/frontYardView.jpg",
    title: "Luxury and Serenity Combined",
  },
];

export default function Page() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hero carousel interval
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroData.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);


const fetchAbout = useCallback(async () => {
  setLoading(true);
  try {
    const data = await getAboutUs();
    setAboutData(data);
  } catch (error) {
    console.error("Failed to fetch about data:", error);
  } finally {
    setLoading(false);
  }
}, [getAboutUs]); // if getAboutUs is stable, can leave as []

useEffect(() => {
  fetchAbout();
}, [fetchAbout]);


  if (loading) {
    return (
      <main
        className={`${red_hat_display.className} flex justify-center items-center h-screen`}
      >
        <p>Loading...</p>
      </main>
    );
  }

  if (!aboutData) {
    return (
      <main
        className={`${red_hat_display.className} flex justify-center items-center h-screen`}
      >
        <p>Failed to load data.</p>
      </main>
    );
  }

  const sections: { title: string; subtitle: string; content: string; images: any[] }[] = Object.values(aboutData);


  return (
    <main className={`${red_hat_display.className}`}>
      <section>
        <div
          className="bg-cover bg-center h-screen flex flex-col justify-center items-center"
          style={{ backgroundImage: `url('/assets/images/hotel_view/View/lakeView.jpg')` }}
        >
          <h2
            className={`${imperialScript.className} font-semibold sm:text-6xl text-4xl text-white text-center capitalize`}
          >
            About us
          </h2>
          <Link href="/booking" className={`${red_hat_display.className} custom-button`}>
            Book Now
          </Link>
        </div>
      </section>

      {sections.map((section, index) => (
        <section
          key={index}
          className={`py-10 ${index % 2 === 1 ? "bg-gray-50" : ""}`}
        >
          <div className="container mx-auto px-4 text-center">
            <h2 className={`${imperialScript.className} custom-h2`}>
              {section.title}
            </h2>
            {section.subtitle && (
              <p className={`${montserrat.className} custom-text mb-4`}>
                {section.subtitle}
              </p>
            )}
            {section.content && (
              <p className="custom-paragraph max-w-4xl mx-auto mb-8">
                {section.content}
              </p>
            )}

            {section.images && section.images.length > 0 && (
              <Carousel className="w-full max-w-6xl mx-auto">
                <CarouselContent>
                  {section.images.map((img, idx) => (
                    <CarouselItem
                      key={img.id || idx}
                      className="md:basis-1/2 lg:basis-1/3"
                    >
                      <div className="p-1">
                        <img
                          src={img.image || "/placeholder.svg"}
                          alt={img.alt_text || section.title || `Image ${idx + 1}`}
                          className="w-full h-64 object-cover rounded-lg"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex" />
                <CarouselNext className="hidden md:flex" />
              </Carousel>
            )}
          </div>
        </section>
      ))}
    </main>
  );
}
