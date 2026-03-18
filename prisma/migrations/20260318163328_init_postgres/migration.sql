-- CreateTable
CREATE TABLE "Program" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "operatingOrganization" TEXT,
    "websiteUrl" TEXT,
    "country" TEXT NOT NULL,
    "regionFocus" TEXT NOT NULL,
    "stageFocus" TEXT NOT NULL,
    "sectorFocus" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "fundingAmount" TEXT,
    "equityTaken" TEXT,
    "fundingModel" TEXT,
    "programDuration" TEXT,
    "programStructure" TEXT,
    "cohortFrequency" TEXT,
    "applicationDeadline" TEXT,
    "notableAlumni" TEXT,
    "keyBenefits" TEXT,
    "investorBacking" TEXT,
    "geoRestrictions" TEXT,
    "followOnPotential" TEXT,
    "tier" TEXT,
    "strategicNotes" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Program_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT,
    "role" TEXT,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT,
    "stage" TEXT,
    "sector" TEXT,
    "region" TEXT,
    "message" TEXT,
    "searchQuery" TEXT,
    "source" TEXT NOT NULL DEFAULT 'no_match_popup',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SurveyResponse" (
    "id" TEXT NOT NULL,
    "email" TEXT,
    "raisingAmount" TEXT,
    "industry" TEXT,
    "closeTimeline" TEXT,
    "biggestFear" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SurveyResponse_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
