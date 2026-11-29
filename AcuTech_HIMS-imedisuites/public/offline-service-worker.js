const CACHE_NAME = "acutechImedisuitesHims-v5";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
    console.log("[SW] Installing:", CACHE_NAME);

    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then(async (cache) => {
                console.log("[SW] Caching:", OFFLINE_URL);

                const response = await fetch(OFFLINE_URL, {
                    cache: "no-store",
                });

                console.log(
                    "[SW] offline.html response:",
                    response.status,
                    response.url
                );

                if (!response.ok) {
                    throw new Error(
                        `Failed to fetch ${OFFLINE_URL}: ${response.status}`
                    );
                }

                await cache.put(OFFLINE_URL, response);

                console.log("[SW] offline.html cached successfully");
            })
            .catch((error) => {
                console.error("[SW] INSTALL FAILED:", error);
                throw error;
            })
    );

    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    console.log("[SW] Activating:", CACHE_NAME);

    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key !== CACHE_NAME)
                        .map((key) => caches.delete(key))
                )
            )
    );

    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    if (event.request.mode !== "navigate") {
        return;
    }

    event.respondWith(
        fetch(event.request).catch(async () => {
            const offlinePage = await caches.match(OFFLINE_URL);

            return (
                offlinePage ||
                new Response("No Internet Connection", {
                    status: 503,
                    headers: {
                        "Content-Type": "text/plain",
                    },
                })
            );
        })
    );
});