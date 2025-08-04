// "use client";

// import { Button } from "@/components/ui/button";
// import { Red_Hat_Display } from "next/font/google";
// import Image from "next/image";
// import Link from "next/link";
// import React from "react";

// const red_hat_display = Red_Hat_Display({
//   weight: "400",
//   subsets: ["latin"],
// });

// const GallerySection = ({ images }: { images: string[] }) => {
//   return (
 

//     <div className="relative grid grid-cols-3 items-center justify-center md:my-24 my-10 xl:px-16 lg:px-10 px-2">
//       <div className="flex flex-col">
//         <Image
//           src={"/assets/images/hotel_view/View/P1515499.jpg"}
//           alt="wholeView"
//           width={400}
//           height={400}
//           className="w-[32vw] md:h-[43vh] sm:h-[33vh] h-[20vh]"
//         />
//         <Image
//           src={"/assets/images/hotel_view/Dining/dinnerWView.jpg"}
//           alt="wholeView"
//           width={400}
//           height={400}
//           className="w-[32vw] md:h-[43vh] sm:h-[33vh] h-[20vh]"
//         />
//       </div>
//       <div className="flex flex-col">
//         <Image
//           src={"/assets/images/hotel_view/View/relaxingonHammock.jpg"}
//           alt="wholeView"
//           width={400}
//           height={400}
//           className="w-[32vw] md:h-[43vh] sm:h-[33vh] h-[20vh]"
//         />
//         <Image
//           src={"/assets/images/hotel_view/View/balconyView.jpg"}
//           alt="wholeView"
//           width={400}
//           height={400}
//           className="w-[32vw] md:h-[43vh] sm:h-[33vh] h-[20vh]"
//         />
//       </div>
//       <div className="flex flex-col">
//         <Image
//           src={"/assets/images/hotel_view/Dining/dining.jpg"}
//           alt="wholeView"
//           width={400}
//           height={400}
//           className="w-[32vw] md:h-[43vh] sm:h-[33vh] h-[20vh]"
//         />
//         <Image
//           src={"/assets/images/hotel_view/View/lakeView.jpg"}
//           alt="wholeView"
//           width={400}
//           height={400}
//           className="w-[32vw] md:h-[43vh] sm:h-[33vh] h-[20vh]"
//         />
//       </div>
//       {/* Link in the lower center */}
//       <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
//         <Link
//           href={"/gallery"}
//           className={`${red_hat_display.className} px-8 py-2 bg-opacity-70 bg-black hover:bg-primary text-white border border-white rounded text-base transition-all duration-300`}
//         >
//           View More
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default GallerySection;

"use client";

import { Red_Hat_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const red_hat_display = Red_Hat_Display({
  weight: "400",
  subsets: ["latin"],
});

const GallerySection = ({ images }: { images: string[] }) => {
  // Limit to the first 6 images and chunk them into groups of 2
  const groupedImages = images.slice(0, 6).reduce((acc: string[][], img, idx) => {
    const groupIndex = Math.floor(idx / 2);
    if (!acc[groupIndex]) acc[groupIndex] = [];
    acc[groupIndex].push(img);
    return acc;
  }, []);

  return (
    <div className="relative grid grid-cols-3 items-center justify-center md:my-24 my-10 xl:px-16 lg:px-10 px-2">
      {groupedImages.map((column, colIndex) => (
        <div key={colIndex} className="flex flex-col">
          {column.map((src, imgIndex) => (
            <Image
              key={imgIndex}
              src={src}
              alt={`gallery-image-${colIndex}-${imgIndex}`}
              width={400}
              height={400}
              className="w-[32vw] md:h-[43vh] sm:h-[33vh] h-[20vh] object-cover"
            />
          ))}
        </div>
      ))}

      {/* Link in the lower center */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <Link
          href={"/gallery"}
          className={`${red_hat_display.className} px-8 py-2 bg-opacity-70 bg-black hover:bg-primary text-white border border-white rounded text-base transition-all duration-300`}
        >
          View More
        </Link>
      </div>
    </div>
  );
};

export default GallerySection;

