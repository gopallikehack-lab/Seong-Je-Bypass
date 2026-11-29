export default async function handler(req, res) {
    const branding = {
        tool: "Nick-Beta-Ka-Tool",
        wrapper_developer: "Seong Je Gium",
        channel: "https://t.me/black_hats_Op",
        owner: "https://t.me/SeongEra"
    };

    function send(status, data) {
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");

        return res.status(status).send(
            JSON.stringify(data, null, 4)
        );
    }

    if (req.method !== "GET") {
        return send(405, {
            success: false,
            ...branding,
            error: "Method not allowed."
        });
    }

    const q = req.query.q;

    if (!q) {
        return send(200, {
            success: true,
            status: "Online",
            ...branding,
            version: "1.0.0",
            usage: "/api?q=YOUR_URL",
            notice: "Use only with authorized links."
        });
    }

    try {
        if (typeof q !== "string") {
            throw new Error("Invalid query");
        }

        const url = new URL(q);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid protocol");
        }
    } catch {
        return send(400, {
            success: false,
            ...branding,
            error: "Invalid URL."
        });
    }

    try {
        const key = process.env.UPSTREAM_API_KEY;

        if (!key) {
            return send(500, {
                success: false,
                ...branding,
                error: "UPSTREAM_API_KEY is missing."
            });
        }

        const upstream = new URL(
            "https://altaf-api-maker.base44.app/functions/lookup"
        );

        upstream.searchParams.set("tool", "nick-bypass");
        upstream.searchParams.set("key", key);
        upstream.searchParams.set("q", q);

        const response = await fetch(upstream, {
            method