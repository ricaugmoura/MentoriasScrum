let cachedReviews = null;
let lastFetched = 0;
const CACHE_DURATION = 24 * 60 * 60 * 1000;

exports.getReviews = async (_req, res) => {
    const { GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID } = process.env;
    const empty = () => res.status(200).json({ success: true, reviews: [] });

    if (!GOOGLE_PLACES_API_KEY || !GOOGLE_PLACE_ID) return empty();
    if (cachedReviews && Date.now() - lastFetched < CACHE_DURATION) {
        return res.status(200).json({ success: true, reviews: cachedReviews, fromCache: true });
    }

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

        cachedReviews = data.result.reviews
            .filter((review) => typeof review.text === 'string' && review.text.trim() && review.author_name)
            .map(({ author_name, rating, text, profile_photo_url, relative_time_description, author_url }) => ({
                author_name, rating, text, profile_photo_url, relative_time_description, author_url
            }));
        lastFetched = Date.now();
        return res.status(200).json({ success: true, reviews: cachedReviews });
    } catch {
        return empty();
    }
};
