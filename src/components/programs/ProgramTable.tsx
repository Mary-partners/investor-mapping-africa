import Link from "next/link";
import Badge from "@/components/ui/Badge";
import type { Program } from "@/lib/types";

export default function ProgramTable({ programs }: { programs: Program[] }) {
  if (programs.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg font-medium">No programs found</p>
        <p className="text-sm mt-1">Try adjusting your filters or search query</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500 font-medium">
            <th className="pb-3 pr-4">Program</th>
            <th className="pb-3 pr-4">Country</th>
            <th className="pb-3 pr-4">Type</th>
            <th className="pb-3 pr-4">Stage</th>
            <th className="pb-3 pr-4">Funding</th>
            <th className="pb-3 pr-4">Tier</th>
            <th className="pb-3">Follow-on</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {programs.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="py-3 pr-4">
                <Link
                  href={`/programs/${p.id}`}
                  className="font-medium text-[#1B2A4A] hover:text-[#D4A843]"
                >
                  {p.name}
                </Link>
                {p.operatingOrganization && (
                  <p className="text-xs text-gray-400">{p.operatingOrganization}</p>
                )}
              </td>
              <td className="py-3 pr-4 text-gray-600">{p.country}</td>
              <td className="py-3 pr-4">
                <Badge variant={p.type}>{p.type}</Badge>
              </td>
              <td className="py-3 pr-4">
                <div className="flex flex-wrap gap-1">
                  {p.stageFocus.slice(0, 2).map((s) => (
                    <span key={s} className="text-xs text-gray-500">{s}</span>
                  ))}
                </div>
              </td>
              <td className="py-3 pr-4">
                {p.fundingAmount && (
                  <span className="font-medium">{p.fundingAmount}</span>
                )}
                {p.fundingModel && (
                  <span className="text-xs text-gray-400 block">{p.fundingModel}</span>
                )}
              </td>
              <td className="py-3 pr-4">
                {p.tier && <Badge variant={p.tier}>{p.tier}</Badge>}
              </td>
              <td className="py-3">
                {p.followOnPotential && (
                  <Badge variant={p.followOnPotential}>{p.followOnPotential}</Badge>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
