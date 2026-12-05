export default async function handler(req, res) {
  const { GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID } = process.env;
  const empty = () => res.status(200).json({ success: true, reviews: [] });

  if (!GOOGLE_PLACES_API_KEY || !GOOGLE_PLACE_ID) return empty();

  try {
    const query = new URLSearchParams({
      place_id: GOOGLE_PLACE_ID,
      fields: 'reviews',
      language: 'pt-BR',
      key: GOOGLE_PLACES_API_KEY
    });
    const response = await fetch('https://maps.googleapis.com/maps/api/place/details/json?' + query, {
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return empty();
    const data = await response.json();
    if (data.status !== 'OK' || !Array.isArray(data.result?.reviews)) return empty();

    const reviews = data.result.reviews
      .filter((review) => typeof review.text === 'string' && review.text.trim() && review.author_name)
      .map(({ author_name, rating, text, profile_photo_url, relative_time_description, author_url }) => ({
        author_name, rating, text, profile_photo_url, relative_time_description, author_url
      }));
    return res.status(200).json({ success: true, reviews });
  } catch {
    return empty();
  }
}
