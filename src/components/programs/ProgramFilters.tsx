"use client";

import { REGIONS, STAGES, SECTORS, PROGRAM_TYPES, FUNDING_MODELS, TIERS, FOLLOW_ON } from "@/lib/constants";
import { FilterState } from "@/lib/types";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

function FilterSection({
  title,
  options,
  selected,
  onChange,
}: {
  title: string;
  options: readonly string[];
  selected: string[];
  onChange: (val: string[]) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-3">
      <button
        className="flex items-center justify-between w-full text-sm font-medium text-gray-700"
        onClick={() => setOpen(!open)}
      >
        <span>
          {title}
          {selected.length > 0 && (
            <span className="ml-2 text-xs bg-[#D4A843] text-white rounded-full px-2 py-0.5">
              {selected.length}
            </span>
          )}
        </span>
        <ChevronDownIcon
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="mt-2 space-y-1 max-h-48 overflow-y-auto">
          {options.map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-gray-900">
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={(e) => {
                  if (e.target.checked) {
                    onChange([...selected, opt]);
                  } else {
                    onChange(selected.filter((s) => s !== opt));
                  }
                }}
                className="rounded border-gray-300 text-[#D4A843] focus:ring-[#D4A843]"
              />
              {opt}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProgramFilters({
  filters,
  onChange,
  onReset,
}: {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}) {
  const activeCount =
    filters.region.length +
    filters.country.length +
    filters.stage.length +
    filters.sector.length +
    filters.type.length +
    filters.fundingModel.length +
    filters.tier.length +
    filters.followOn.length;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-gray-900">Filters</h3>
        {activeCount > 0 && (
          <button
            onClick={onReset}
            className="text-xs text-[#D4A843] hover:underline"
          >
            Clear all ({activeCount})
          </button>
        )}
      </div>

      <FilterSection
        title="Region"
        options={REGIONS}
        selected={filters.region}
        onChange={(val) => onChange({ ...filters, region: val })}
      />
      <FilterSection
        title="Stage"
        options={STAGES}
        selected={filters.stage}
        onChange={(val) => onChange({ ...filters, stage: val })}
      />
      <FilterSection
        title="Sector"
        options={SECTORS}
        selected={filters.sector}
        onChange={(val) => onChange({ ...filters, sector: val })}
      />
      <FilterSection
        title="Program Type"
        options={PROGRAM_TYPES}
        selected={filters.type}
        onChange={(val) => onChange({ ...filters, type: val })}
      />
      <FilterSection
        title="Funding Model"
        options={FUNDING_MODELS}
        selected={filters.fundingModel}
        onChange={(val) => onChange({ ...filters, fundingModel: val })}
      />
      <FilterSection
        title="Tier"
        options={TIERS}
        selected={filters.tier}
        onChange={(val) => onChange({ ...filters, tier: val })}
      />
      <FilterSection
        title="Follow-on Potential"
        options={FOLLOW_ON}
        selected={filters.followOn}
        onChange={(val) => onChange({ ...filters, followOn: val })}
      />
    </div>
  );
}
