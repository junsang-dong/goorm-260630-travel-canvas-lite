import { UnsplashPhoto } from "@/types";

const UNSPLASH_API_URL = "https://api.unsplash.com";

function getAccessKey(): string {
  const key = process.env.EXPO_PUBLIC_UNSPLASH_ACCESS_KEY;
  if (!key) throw new Error("EXPO_PUBLIC_UNSPLASH_ACCESS_KEY is not set");
  return key;
}

export async function searchPhotos(
  query: string,
  count: number = 9
): Promise<UnsplashPhoto[]> {
  const params = new URLSearchParams({
    query,
    per_page: String(count),
    orientation: "landscape",
  });

  const response = await fetch(
    `${UNSPLASH_API_URL}/search/photos?${params}`,
    {
      headers: {
        Authorization: `Client-ID ${getAccessKey()}`,
        "Accept-Version": "v1",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Unsplash API error: ${response.status}`);
  }

  const data = await response.json();
  return data.results as UnsplashPhoto[];
}
