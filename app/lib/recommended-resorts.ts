import resortsData from "../../data/slope-resorts.json";

export type RecommendedResort = {
  name: string;
  slug: string;
  officialWebsite: string;
  sourceUrls: string[];
  level: string | null;
  lifts: string | null;
  parking: string | null;
  gastronomy: string | null;
  skiSchool: string | null;
  rental: string | null;
  familyAttractions: string | null;
  accommodationNearby: string | null;
  shortRecommendation: string;
  lastCheckedAt: string;
  lastUpdatedAt: string;
  sourceStatus: "active" | "temporarily_failed" | "stale";
  notes: string[];
  errorMessage?: string | null;
  fieldSources: Record<string, string[]>;
};

type RecommendedResortDataFile = {
  generatedAt: string | null;
  resorts: RecommendedResort[];
};

const typedData = resortsData as RecommendedResortDataFile;

export function getRecommendedResorts() {
  return typedData.resorts;
}

export function getRecommendedResortsGeneratedAt() {
  return typedData.generatedAt;
}
