interface Room {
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
}
