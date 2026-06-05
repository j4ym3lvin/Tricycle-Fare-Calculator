export type LandmarkCategory =
  | "mall"
  | "terminal"
  | "hospital"
  | "school"
  | "government"
  | "barangay"
  | "church"
  | "market"
  | "other";

export type Landmark = {
  id: string;
  name: string;
  barangay: string;
  category: LandmarkCategory;
};

export const landmarks: Landmark[] = [
  {
    id: "sm-lucena",
    name: "SM City Lucena",
    barangay: "Ibabang Dupay",
    category: "mall",
  },
  {
    id: "pacific-mall-lucena",
    name: "Pacific Mall Lucena",
    barangay: "Ibabang Iyam",
    category: "mall",
  },
  {
    id: "lucena-grand-terminal",
    name: "Lucena Grand Terminal",
    barangay: "Ilayang Dupay",
    category: "terminal",
  },
  {
    id: "quezon-medical-center",
    name: "Quezon Medical Center",
    barangay: "Gulang-Gulang",
    category: "hospital",
  },
  {
    id: "lucena-city-hall",
    name: "Lucena City Hall",
    barangay: "Barangay 1",
    category: "government",
  },
  {
    id: "dalubhasaan-ng-lungsod-ng-lucena",
    name: "Dalubhasaan ng Lungsod ng Lucena",
    barangay: "Isabang",
    category: "school",
  },
  {
    id: "st-anne-college-lucena",
    name: "St. Anne College Lucena",
    barangay: "Gulang-Gulang",
    category: "school",
  },
  {
    id: "quezon-national-high-school",
    name: "Quezon National High School",
    barangay: "Ibabang Iyam",
    category: "school",
  },
  {
    id: "lucena-public-market",
    name: "Lucena Public Market",
    barangay: "Barangay 6",
    category: "market",
  },
  {
    id: "st-ferdinand-cathedral",
    name: "Saint Ferdinand Cathedral",
    barangay: "Barangay 5",
    category: "church",
  },
];