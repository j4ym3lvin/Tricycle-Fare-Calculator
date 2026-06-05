export type SavedRoute = {
  from: string;
  to: string;
  distanceKm: number;
};

export const savedRoutes: SavedRoute[] = [
  {
    from: "sm-lucena",
    to: "pacific-mall-lucena",
    distanceKm: 3.4,
  },
  {
    from: "sm-lucena",
    to: "lucena-grand-terminal",
    distanceKm: 4.2,
  },
  {
    from: "pacific-mall-lucena",
    to: "lucena-grand-terminal",
    distanceKm: 2.8,
  },
  {
    from: "quezon-medical-center",
    to: "sm-lucena",
    distanceKm: 3.6,
  },
  {
    from: "lucena-city-hall",
    to: "lucena-public-market",
    distanceKm: 0.8,
  },
];