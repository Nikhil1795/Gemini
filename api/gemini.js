export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.status(405).json({ error: "Method not allowed" });
        return;
    }

    const { question } = req.body || {};
    if (!question || typeof question !== "string") {
        res.status(400).json({ error: "Missing question" });
        return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        res.status(500).json({ error: "Server misconfigured: missing GEMINI_API_KEY" });
        return;
    }

    try {
        const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ contents: [{ parts: [{ text: question }] }] }),
            }
        );

        const data = await geminiRes.json();

        if (!geminiRes.ok) {
            res.status(geminiRes.status).json({ error: data?.error?.message || "Gemini API error" });
            return;
        }

        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || null;
        res.status(200).json({ text });
    } catch (err) {
        res.status(502).json({ error: "Failed to reach Gemini API" });
    }
}
