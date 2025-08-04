// lib/fetchFeaturedRooms.ts
export async function fetchFeaturedRooms() {
  try {
    const res = await fetch("http://localhost:8000/api/rooms/featured-rooms/", {
      next: {
        revalidate: 3600, // revalidate every 1 hour
      },
    });

    if (!res.ok) {
      console.error(`Fetch error: ${res.status} - ${res.statusText}`);
      return null;
    }

    const response = await res.json();
    return response.data;
  } catch (error) {
    console.error("Error fetching featured rooms:", error);
    return null;
  }
}

export async function fetchRoomsDetail(slug: string) {
  try {
    const res = await fetch(`http://localhost:8000/api/rooms/rooms/${slug}`, {
      next: {
        revalidate: 3600, // revalidate every 1 hour
      },
    });

    if (!res.ok) {
      console.error(`Fetch error: ${res.status} - ${res.statusText}`);
      return null;
    }

    const response = await res.json();
    return response.data;
  } catch (error) {
    console.error("Error fetching featured rooms:", error);
    return null;
  }
}

// lib/fetchFeaturedRooms.ts
export async function fetchRooms() {
  try {
    const res = await fetch("http://localhost:8000/api/rooms/rooms/", {
      next: {
        revalidate: 3600,
      },
    });

    if (!res.ok) {
      console.error(`Fetch error: ${res.status} - ${res.statusText}`);
      return {
        data: [],
        meta: {
          links: { next: null, previous: null },
          count: 0,
          page_number: 1,
          total_pages: 1,
        },
      };
    }

    const response = await res.json();
    return { data: response.data, meta: response.meta };
  } catch (error) {
    console.error("Error fetching featured rooms:", error);
    return {
      data: [],
      meta: {
        links: { next: null, previous: null },
        count: 0,
        page_number: 1,
        total_pages: 1,
      },
    };
  }
}

export async function fetchGallery() {
  try {
    const res = await fetch("http://localhost:8000/api/rooms/gallery/", {
      next: {
        revalidate: 3600,
      },
    });

    if (!res.ok) {
      console.error(`Fetch error: ${res.status} - ${res.statusText}`);
      return [];
    }

    const response = await res.json();
    return response.data;
  } catch (error) {
    console.error("Error fetching gallery:", error);
    return [];
  }
}

export async function getAboutUs() {
  try {
    const res = await fetch("http://localhost:8000/api/about/", {
      next: {
        revalidate: 3600, // revalidate every 1 hour
      },
    });
    if (!res.ok) {
      console.error(`Fetch error: ${res.status} - ${res.statusText}`);
      return null;
    }

    const response = await res.json();
    return response.data;
  } catch (error) {
    console.error("Error fetching about us:", error);
    return null;
  }
}


export async function gethotelInfo() {
  try {
    const res = await fetch("http://localhost:8000/api/hotel-info/", {
      next: {
        revalidate: 3600, // revalidate every 1 hour
      },
    });
    if (!res.ok) {
      console.error(`Fetch error: ${res.status} - ${res.statusText}`);
      return null;
    }

    const response = await res.json();
    return response.data;
  } catch (error) {
    console.error("Error fetching info:", error);
    return null;
  }
}



