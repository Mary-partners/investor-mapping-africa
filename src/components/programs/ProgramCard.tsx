import Link from "next/link";
import Badge from "@/components/ui/Badge";
import type { Program } from "@/lib/types";

export default function ProgramCard({ program }: { program: Program }) {
  return (
    <Link
      href={`/programs/${program.id}`}
      className="block bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md hover:border-[#D4A843]/50 transition-all"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{program.name}</h3>
          {program.operatingOrganization && (
            <p className="text-sm text-gray-500 mt-0.5">
              {program.operatingOrganization}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          {program.tier && <Badge variant={program.tier}>{program.tier}</Badge>}
          <Badge variant={program.type}>{program.type}</Badge>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-[#1B2A4A]/10 text-[#1B2A4A]">
          {program.country}
        </span>
        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">
          {program.regionFocus}
        </span>
        {program.fundingModel && (
          <Badge variant={program.fundingModel}>{program.fundingModel}</Badge>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1">
        {program.sectorFocus.slice(0, 3).map((s) => (
          <span key={s} className="text-xs text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded">
            {s}
          </span>
        ))}
        {program.sectorFocus.length > 3 && (
          <span className="text-xs text-gray-400">
            +{program.sectorFocus.length - 3}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <div className="text-gray-600">
          {program.fundingAmount && (
            <span className="font-medium text-[#1B2A4A]">{program.fundingAmount}</span>
          )}
          {program.equityTaken && program.equityTaken !== "None" && (
            <span className="text-gray-400 ml-2">({program.equityTaken} equity)</span>
          )}
        </div>
        {program.followOnPotential && (
          <Badge variant={program.followOnPotential}>
            {program.followOnPotential} follow-on
          </Badge>
        )}
      </div>

      {program.strategicNotes && (
        <p className="mt-2 text-xs text-gray-500 italic line-clamp-2">
          {program.strategicNotes}
        </p>
      )}
    </Link>
  );
}
