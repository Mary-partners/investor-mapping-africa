import { PrismaClient } from "@prisma/client";
import * as XLSX from "xlsx";

const prisma = new PrismaClient();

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

async function main() {
  const filePath = "/Users/maryndinda/Library/CloudStorage/OneDrive-CFOLead/2026/CFO Partners/Investor Mapping in Africa/Africa Accelerator & Venture Program Database.xlsx";
  console.log("Reading Excel from:", filePath);

  const wb = XLSX.readFile(filePath);
  const ws = wb.Sheets["Accelerator Database"];
  const rows = XLSX.utils.sheet_to_json<Record<string, string>>(ws);
  console.log(`Found ${rows.length} programs in Excel`);

  await prisma.program.deleteMany();
  console.log("Cleared existing programs");

  let count = 0;
  for (const row of rows) {
    const name = row["Program Name"];
    if (!name || name.trim() === "") continue;

    try {
      await prisma.program.create({
        data: {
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
        },
      });
      count++;
      if (count % 50 === 0) console.log(`Seeded ${count} programs...`);
    } catch (err) {
      console.error(`Failed to seed "${name}":`, err);
    }
  }

  console.log(`Successfully seeded ${count} programs!`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
