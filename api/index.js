export default function handler(req, res) {
    res.setHeader("Content-Type", "application/json");

    return res.status(200).send(
        JSON.stringify({
            success: true,
            status: "Online",
            tool: "Nick-Beta-Ka-Tool",
            developer: "Seong Je Gium"
        }, null, 4)
    );
}