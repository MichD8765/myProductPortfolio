import { google } from "googleapis";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { email, vote, source } = req.body;

    if (!email || !vote) {
      return res.status(400).json({ error: "Email and vote are required" });
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "Votes!A:F",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            email,
            vote,
            1,
            source || "portfolio-site",
            new Date().toISOString(),
            req.headers["user-agent"] || "",
          ],
        ],
      },
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Vote error:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
}