import process from "node:process";

const sendJson = (res, status, payload) => {
  if (typeof res.status === "function" && typeof res.json === "function") {
    return res.status(status).json(payload);
  }

  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
};

export default async function unsplashPhotoHandler(req, res, options = {}) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  const requestUrl = new URL(req.url, `https://${req.headers.host || "localhost"}`);
  const queryParam = typeof req.query?.query === "string"
    ? req.query.query
    : requestUrl.searchParams.get("query") || "";
  const fallbackParam = typeof req.query?.fallback === "string"
    ? req.query.fallback
    : requestUrl.searchParams.get("fallback") || "";
  const query = queryParam
    .trim()
    .slice(0, 120);
  const fallback = fallbackParam.trim().slice(0, 120);

  if (!query) {
    return sendJson(res, 400, { error: "A destination photo query is required." });
  }

  const accessKey = options.accessKey || process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    return sendJson(res, 503, { error: "Unsplash photo search is not configured." });
  }

  try {
    const searches = [...new Set([query, fallback].filter(Boolean))];
    let photo = null;

    for (const searchQuery of searches) {
      const searchUrl = new URL("https://api.unsplash.com/search/photos");
      searchUrl.searchParams.set("query", searchQuery);
      searchUrl.searchParams.set("per_page", "1");
      searchUrl.searchParams.set("orientation", "landscape");
      searchUrl.searchParams.set("content_filter", "high");

      const response = await fetch(searchUrl, {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
          "Accept-Version": "v1",
        },
      });

      if (!response.ok) {
        console.error("Unsplash search failed:", response.status);
        return sendJson(res, 502, { error: "Unsplash photo search failed." });
      }

      const result = await response.json();
      photo = result.results?.[0] ?? null;
      if (photo?.urls?.regular) break;
    }

    if (!photo?.urls?.regular) {
      return sendJson(res, 404, { photo: null });
    }

    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    return sendJson(res, 200, {
      photo: {
        id: photo.id,
        url: photo.urls.regular,
        alt: photo.alt_description || photo.description || "",
        photographer: photo.user?.name || "Unsplash photographer",
        photographerUrl: photo.user?.links?.html || "https://unsplash.com",
        photoUrl: photo.links?.html || "https://unsplash.com",
      },
    });
  } catch (error) {
    console.error("Unsplash photo request failed:", error);
    return sendJson(res, 502, { error: "Unable to search Unsplash right now." });
  }
}
