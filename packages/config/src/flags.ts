export const features = {
  monthlySubscription: "planned",
  annualSubscription: "planned",
  courseBundles: "planned",
  commercialOptions: "planned",
  certificates: "planned",
  aiWriting: "planned",
  pronunciation: "planned",
  chat: "planned",
  forum: "planned",
  comments: "planned",
  youtube: "planned",
  tiktok: "planned",
  liveStreams: "planned",
  manualPayments: "planned",
  externalSaas: "planned",
} as const satisfies Record<string, "planned" | "implemented">;
export type Feature = keyof typeof features;
export function isFeatureEnabled(key: Feature, enabled: ReadonlySet<Feature>) {
  const status: Record<Feature, "planned" | "implemented"> = features;
  return status[key] === "implemented" && enabled.has(key);
}
