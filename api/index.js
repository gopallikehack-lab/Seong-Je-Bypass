export default function handler(req, res) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");

    try {
        const url = new URL(req.url, "http://localhost");
        const q = url.searchParams.get("q");

        return res.status(200).send(
            JSON.stringify({
                success: true,
                status: "Online",
                tool: "Nick-Beta-Ka-Tool",
                developer: "Seong Je Gium",
                channel: "https://t.me/black_hats_Op",
                owner: "https://t.me/SeongEra",
                query: q || null
            }, null, 4)
        );

    } catch (error) {
        return res.status(500).send(
            JSON.stringify({
                success: false,
                error: error.message
            }, null, 4)
        );
    }
}