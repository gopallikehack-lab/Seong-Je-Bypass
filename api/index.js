export default async function handler(req, res) {
    const send = (status, data) => {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        return res.status(status).send(JSON.stringify(data, null, 4));
    };

    const branding = {
        tool: "Nick-Beta-Ka-Tool",
        developer: "Seong Je Gium",
        channel: "https://t.me/black_hats_Op",
        owner: "https://t.me/SeongEra"
    };

    if (req.method !== "GET") {
        return send(405, {
            success: false,
            ...branding,
            error: "Only GET requests are supported."
        });
    }

    const q = req.query.q;

    if (!q || typeof q !== "string") {
        return send(400, {
            success: false,
            ...branding,
            error: "Missing query parameter.",
            usage: "/api?q=YOUR_URL"
        });
    }

    try {
        const url = new URL(q);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid protocol");
        }
    } catch {
        return send(400, {
            success: false,
            ...branding,
            error: "Please provide a valid HTTP or HTTPS URL."
        });
    }

    try {
        const key = process.env.UPSTREAM_API_KEY;

        if (!key) {
            return send(500, {
                success: false,
                ...branding,
                error: "Server configuration incomplete."
            });
        }

        const upstream = new URL(
            "https://altaf-api-maker.base44.app/functions/lookup"
        );

        upstream.searchParams.set("tool", "nick-bypass");
        upstream.searchParams.set("key", key);
        upstream.searchParams.set("q", q);

        const response = await fetch(upstream, {
            signal: AbortSignal.timeout(20000)
        });

        const data = await response.json();

        const {
            developer: provider,
            key: hiddenKey,
            tool: originalTool,
            query: originalQuery,
            success,
            ...remaining
        } = data;

        return send(response.status, {
            success,
            ...branding,
            provider: provider?.name || "Altaf",
            ...remaining
        });

    } catch (error) {
        return send(502, {
            success: false,
            ...branding,
            error: "Upstream API unavailable."
        });
    }
}
