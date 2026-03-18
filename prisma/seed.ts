import Database from "better-sqlite3";
import * as XLSX from "xlsx";
import * as path from "path";
import { randomBytes } from "crypto";

function cuid(): string {
  return "c" + randomBytes(12).toString("hex");
}

function classifyTier(row: Record<string, string>): string {
  const followOn = row["Follow-on Funding Potential"] || "";
  const type = row["Type"] || "";
  const fundingModel = row["Funding Model"] || "";
  const funding = row["Funding Amount (USD)"] || "";

  if (followOn === "High" && (type === "Accelerator" || type === "Venture Studio")) return "Tier 1";
  if (funding.includes("500") || funding.includes("1,000") || funding.toLowerCase().includes("million")) return "Tier 1";
  if (fundingModel === "Grant" || fundingModel === "Hybrid") {
    if (followOn === "High" || followOn === "Medium") return "Tier 2";
  }
  if (followOn === "Medium") return "Tier 2";
  return "Tier 3";
}

function parseArrayField(value: string | undefined): string[] {
  if (!value) return [];
  return value.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
}

const dbPath = path.join(process.cwd(), "prisma", "dev.db");
const db = new Database(dbPath);

const filePath = "/Users/maryndinda/Library/CloudStorage/OneDrive-CFOLead/2026/CFO Partners/Investor Mapping in Africa/Africa Accelerator & Venture Program Database.xlsx";
console.log("Reading Excel from:", filePath);

const wb = XLSX.readFile(filePath);
const ws = wb.Sheets["Accelerator Database"];
const rows = XLSX.utils.sheet_to_json<Record<string, string>>(ws);
console.log(`Found ${rows.length} programs in Excel`);

// Clear existing
db.exec("DELETE FROM Program");

const insert = db.prepare(`
  INSERT INTO Program (id, name, operatingOrganization, websiteUrl, country, regionFocus,
    stageFocus, sectorFocus, type, fundingAmount, equityTaken, fundingModel,
    programDuration, programStructure, cohortFrequency, applicationDeadline,
    notableAlumni, keyBenefits, investorBacking, geoRestrictions,
    followOnPotential, tier, strategicNotes, active, createdAt, updatedAt)
  VALUES (@id, @name, @operatingOrganization, @websiteUrl, @country, @regionFocus,
    @stageFocus, @sectorFocus, @type, @fundingAmount, @equityTaken, @fundingModel,
    @programDuration, @programStructure, @cohortFrequency, @applicationDeadline,
    @notableAlumni, @keyBenefits, @investorBacking, @geoRestrictions,
    @followOnPotential, @tier, @strategicNotes, @active, @createdAt, @updatedAt)
`);

const now = new Date().toISOString();
let count = 0;

const insertMany = db.transaction((programs: Record<string, string>[]) => {
  for (const row of programs) {
    const name = row["Program Name"];
    if (!name || name.trim() === "") continue;

    try {
      insert.run({
        id: cuid(),
        name: name.trim(),
        operatingOrganization: row["Operating Organization"] || null,
        websiteUrl: row["Website URL"] || null,
        country: (row["Country / Region Focus"] || "Unknown").trim(),
        regionFocus: (row["Region Group"] || "Pan-African").trim(),
        stageFocus: JSON.stringify(parseArrayField(row["Stage Focus"])),
        sectorFocus: JSON.stringify(parseArrayField(row["Sector Focus"])),
        type: row["Type"] || "Accelerator",
        fundingAmount: row["Funding Amount (USD)"] || null,
        equityTaken: row["Equity Taken"] || null,
        fundingModel: row["Funding Model"] || null,
        programDuration: row["Program Duration"] || null,
        programStructure: row["Program Structure"] || null,
        cohortFrequency: row["Cohort Frequency"] || null,
        applicationDeadline: row["Application Deadlines"] || null,
        notableAlumni: row["Notable Alumni"] ? JSON.stringify(parseArrayField(row["Notable Alumni"])) : null,
        keyBenefits: row["Key Benefits"] ? JSON.stringify(parseArrayField(row["Key Benefits"])) : null,
        investorBacking: row["Investor/Partner Backing"] ? JSON.stringify(parseArrayField(row["Investor/Partner Backing"])) : null,
        geoRestrictions: row["Geographic Restrictions"] || null,
        followOnPotential: row["Follow-on Funding Potential"] || null,
        tier: classifyTier(row),
        strategicNotes: row["Strategic Notes"] || null,
        active: 1,
        createdAt: now,
        updatedAt: now,
      });
      count++;
    } catch (err) {
      console.error(`Failed to seed "${name}":`, err);
    }
  }
});

insertMany(rows);
db.close();

console.log(`Successfully seeded ${count} programs!`);
