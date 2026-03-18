import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import Link from "next/link";

export const dynamic = "force-dynamic";

function parseJsonField(value: string | null): string[] {
  if (!value) return [];
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const program = await prisma.program.findUnique({ where: { id } });

  if (!program) return notFound();

  const stageFocus = parseJsonField(program.stageFocus);
  const sectorFocus = parseJsonField(program.sectorFocus);
  const notableAlumni = parseJsonField(program.notableAlumni);
  const keyBenefits = parseJsonField(program.keyBenefits);
  const investorBacking = parseJsonField(program.investorBacking);

  // Find related programs (same region or type)
  const related = await prisma.program.findMany({
    where: {
      active: true,
      id: { not: program.id },
      OR: [
        { regionFocus: program.regionFocus },
        { type: program.type },
      ],
    },
    take: 4,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/programs"
        className="text-sm text-gray-500 hover:text-[#D4A843] mb-6 inline-flex items-center gap-1"
      >
        &larr; Back to Programs
      </Link>

      <div className="bg-white rounded-lg border border-gray-200 p-8 mt-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-[#1B2A4A]">{program.name}</h1>
            {program.operatingOrganization && (
              <p className="text-gray-500 mt-1">by {program.operatingOrganization}</p>
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            {program.tier && <Badge variant={program.tier}>{program.tier}</Badge>}
            <Badge variant={program.type}>{program.type}</Badge>
            {program.followOnPotential && (
              <Badge variant={program.followOnPotential}>
                {program.followOnPotential} follow-on
              </Badge>
            )}
          </div>
        </div>

        {/* Strategic Notes */}
        {program.strategicNotes && (
          <div className="bg-[#D4A843]/10 border border-[#D4A843]/30 rounded-lg p-4 mb-8">
            <p className="text-sm font-medium text-[#1B2A4A] mb-1">Strategic Insight</p>
            <p className="text-sm text-gray-700">{program.strategicNotes}</p>
          </div>
        )}

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-5">
            <DetailRow label="Country" value={program.country} />
            <DetailRow label="Region Focus" value={program.regionFocus} />
            <DetailRow label="Program Structure" value={program.programStructure} />
            <DetailRow label="Program Duration" value={program.programDuration} />
            <DetailRow label="Cohort Frequency" value={program.cohortFrequency} />
            <DetailRow label="Application Deadline" value={program.applicationDeadline} />
            <DetailRow label="Geographic Restrictions" value={program.geoRestrictions} />
            {program.websiteUrl && (
              <div>
                <p className="text-sm font-medium text-gray-500">Website</p>
                <a
                  href={program.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4A843] hover:underline text-sm"
                >
                  {program.websiteUrl}
                </a>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <DetailRow label="Funding Amount" value={program.fundingAmount} />
            <DetailRow label="Equity Taken" value={program.equityTaken} />
            <DetailRow label="Funding Model" value={program.fundingModel} />

            {stageFocus.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Stage Focus</p>
                <div className="flex flex-wrap gap-1">
                  {stageFocus.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>
            )}

            {sectorFocus.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Sector Focus</p>
                <div className="flex flex-wrap gap-1">
                  {sectorFocus.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Lists */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 pt-8 border-t border-gray-100">
          {keyBenefits.length > 0 && (
            <ListSection title="Key Benefits" items={keyBenefits} />
          )}
          {investorBacking.length > 0 && (
            <ListSection title="Investor / Partner Backing" items={investorBacking} />
          )}
          {notableAlumni.length > 0 && (
            <ListSection title="Notable Alumni" items={notableAlumni} />
          )}
        </div>
      </div>

      {/* Related Programs */}
      {related.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-[#1B2A4A] mb-4">Related Programs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/programs/${r.id}`}
                className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
              >
                <p className="font-medium text-[#1B2A4A]">{r.name}</p>
                <p className="text-sm text-gray-500">{r.country} &middot; {r.type}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="text-sm text-gray-900">{value}</p>
    </div>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-500 mb-2">{title}</p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item} className="text-sm text-gray-700 flex items-start gap-2">
            <span className="text-[#D4A843] mt-0.5">&#8226;</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
