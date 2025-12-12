export interface Sponsor {
  id: string;
  name: string;
  logo?: string;
  category: "gold" | "silver" | "bronze" | "partner" | "media";
  url?: string;
}

export const sponsors: Sponsor[] = [
  {
    id: "sponsor-1",
    name: "Tech Sponsor",
    category: "gold",
    url: "#",
  },
  {
    id: "sponsor-2",
    name: "Community Partner",
    category: "partner",
    url: "#",
  },
  {
    id: "sponsor-3",
    name: "Media Partner",
    category: "media",
    url: "#",
  },
];

export const getSponsorsByCategory = (category: string): Sponsor[] => {
  return sponsors.filter((sponsor) => sponsor.category === category);
};

