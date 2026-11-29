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

    try {
        const url = new URL(req.url, "http://localhost");
        const q = url.searchParams.get("q");

        if (!q) {
            return send(200, {
                success: true,
                status: "Online",
                ...branding,
                usage: "/?q=YOUR_URL"
            });
        }

        let target;

        try {
            target = new URL(q);

            if (!["https:", "http:"].includes(target.protocol)) {
                throw new Error("Invalid protocol");
            }
        } catch {
            return send(400, {
                success: false,
                ...branding,
                error: "Invalid URL"
            });
        }

        const key = process.env.UPSTREAM_API_KEY;

        if (!key) {
            return send(500, {
                success: false,
                ...branding,
                error: "UPSTREAM_API_KEY is missing"
            });
        }

        const upstream = new URL(
            "https://altaf-api-maker.base44.app/functions/lookup"
        );

        upstream.searchParams.set("tool", "nick-bypass");
        upstream.searchParams.set("key", key);
        upstream.searchParams.set("q", q);

        const response = await fetch(upstream, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            },
            signal: AbortSignal.timeout(20000)
        });

        const data = await response.json();

        const {
    key: hiddenKey,
    tool: originalTool,
    query: originalQuery,
    notice,
    developer,
    provider,
    ...result
} = data;

        return send(response.status, {
            ...branding,
            ...result
        });

    } catch (error) {
        console.error("API request failed:", error.name);

        return send(502, {
            success: false,
            ...branding,
            error: "Upstream API request failed",
            error_type: error.name
        });
    }
}