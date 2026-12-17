import { useEffect, useState } from "react";

const photoCache = new Map();

const withUnsplashAttribution = (href) => {
  try {
    const url = new URL(href);
    url.searchParams.set("utm_source", "travel_planner");
    url.searchParams.set("utm_medium", "referral");
    return url.toString();
  } catch {
    return "https://unsplash.com/?utm_source=travel_planner&utm_medium=referral";
  }
};

function DestinationPhoto({ query, destination }) {
  const [photoResult, setPhotoResult] = useState(null);
  const cacheKey = `${query}\u0000${destination}`;

  useEffect(() => {
    if (!query) return undefined;

    let active = true;
    const requestKey = `${query}\u0000${destination}`;
    let photoRequest = photoCache.get(requestKey);

    if (!photoRequest) {
      const params = new URLSearchParams({ query, fallback: destination || "" });
      photoRequest = fetch(`/api/unsplash-photo?${params}`)
        .then(async (response) => {
          const result = await response.json().catch(() => ({}));
          if (!response.ok) {
            throw new Error(
              `Unsplash photo search returned ${response.status}: ${result.error || "No error detail returned."}`,
            );
          }
          return result.photo ?? null;
        })
        .catch((error) => {
          photoCache.delete(requestKey);
          throw error;
        });
      photoCache.set(requestKey, photoRequest);
    }

    photoRequest
      .then((photo) => {
        if (active) {
          if (!photo) {
            console.warn(`No Unsplash photo found for ${destination}.`);
          }
          setPhotoResult({ cacheKey: requestKey, photo });
        }
      })
      .catch((error) => {
        if (active) console.warn("Destination photo could not be loaded.", error);
      });

    return () => {
      active = false;
    };
  }, [cacheKey, destination, query]);

  const photo = photoResult?.cacheKey === cacheKey ? photoResult.photo : null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      {photo?.url && (
        <img
          src={photo.url}
          alt={photo.alt || `${destination} destination`}
          className="absolute inset-0 block h-full w-full object-cover object-center"
          fetchPriority="high"
          onError={() => {
            photoCache.set(cacheKey, Promise.resolve(null));
            setPhotoResult({ cacheKey, photo: null });
            console.error(`The Unsplash image URL failed to load for ${destination}.`);
          }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#17251f]/70 via-[#17251f]/40 to-[#17251f]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#17251f]/35 via-transparent to-[#17251f]/10" />
      {photo?.url && (
        <p className="pointer-events-auto absolute bottom-3 right-4 m-0 max-w-[75%] truncate text-right text-[0.68rem] text-white/80 drop-shadow">
          Photo by{" "}
          <a
            href={withUnsplashAttribution(photo.photographerUrl)}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-white underline underline-offset-2"
          >
            {photo.photographer}
          </a>{" "}
          on{" "}
          <a
            href={withUnsplashAttribution(photo.photoUrl)}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-white underline underline-offset-2"
          >
            Unsplash
          </a>
        </p>
      )}
    </div>
  );
}

export default DestinationPhoto;
