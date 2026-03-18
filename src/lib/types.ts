export interface Program {
  id: string;
  name: string;
  operatingOrganization: string | null;
  websiteUrl: string | null;
  country: string;
  regionFocus: string;
  stageFocus: string[];
  sectorFocus: string[];
  type: string;
  fundingAmount: string | null;
  equityTaken: string | null;
  fundingModel: string | null;
  programDuration: string | null;
  programStructure: string | null;
  cohortFrequency: string | null;
  applicationDeadline: string | null;
  notableAlumni: string[];
  keyBenefits: string[];
  investorBacking: string[];
  geoRestrictions: string | null;
  followOnPotential: string | null;
  tier: string | null;
  strategicNotes: string | null;
  active: boolean;
}

export interface ProgramsResponse {
  programs: Program[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FilterState {
  q: string;
  region: string[];
  country: string[];
  stage: string[];
  sector: string[];
  type: string[];
  fundingModel: string[];
  tier: string[];
  followOn: string[];
}
