// src/lib/sheets.ts
import { google } from "googleapis";
import { env } from "./env";

/** Auth client siap pakai (JWT via SA, atau GoogleAuth fallback) */
async function getAuthClient() {
  if (env.GOOGLE_SA_CLIENT_EMAIL && env.GOOGLE_SA_PRIVATE_KEY) {
    return new google.auth.JWT({
      email: env.GOOGLE_SA_CLIENT_EMAIL,
      key: env.GOOGLE_SA_PRIVATE_KEY.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
  }
  const ga = new google.auth.GoogleAuth({
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return await ga.getClient();
}

/** Bersihkan ID & range dari kutip/CR/whitespace; auto-lengkapi jika user isi cuma nama tab */
function normalizeSheetsEnv() {
  const spreadsheetId = (env.GOOGLE_SHEETS_SPREADSHEET_ID ?? "")
    .trim()
    .replace(/\r/g, "");

  let range = (env.GOOGLE_SHEETS_RANGE ?? "")
    .trim()
    .replace(/\r/g, "")
    .replace(/^['"]|['"]$/g, ""); // buang kutip awal/akhir

  if (!range) range = "Leads!A:Z";
  if (!range.includes("!")) range = `${range}!A:Z`;

  return { spreadsheetId, range };
}

export async function appendLeadRow(values: any[]) {
  const authClient = await getAuthClient();
  const sheets = google.sheets({ version: "v4", auth: authClient as any });

  const { spreadsheetId, range } = normalizeSheetsEnv();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [values] },
  });
}
