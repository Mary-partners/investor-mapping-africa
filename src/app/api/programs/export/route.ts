import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const programs = await prisma.program.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  });

  const headers = [
    "Program Name",
    "Operating Organization",
    "Website",
    "Country",
    "Region",
    "Stage Focus",
    "Sector Focus",
    "Type",
    "Funding Amount",
    "Equity Taken",
    "Funding Model",
    "Program Duration",
    "Structure",
    "Cohort Frequency",
    "Application Deadline",
    "Notable Alumni",
    "Key Benefits",
    "Investor Backing",
    "Geographic Restrictions",
    "Follow-on Potential",
    "Tier",
    "Strategic Notes",
  ];

  const rows = programs.map((p) => [
    p.name,
    p.operatingOrganization || "",
    p.websiteUrl || "",
    p.country,
    p.regionFocus,
    p.stageFocus,
    p.sectorFocus,
    p.type,
    p.fundingAmount || "",
    p.equityTaken || "",
    p.fundingModel || "",
    p.programDuration || "",
    p.programStructure || "",
    p.cohortFrequency || "",
    p.applicationDeadline || "",
    p.notableAlumni || "",
    p.keyBenefits || "",
    p.investorBacking || "",
    p.geoRestrictions || "",
    p.followOnPotential || "",
    p.tier || "",
    p.strategicNotes || "",
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    ),
  ].join("\n");

  return new NextResponse(csvContent, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition":
        'attachment; filename="african-accelerators-database.csv"',
    },
  });
}
