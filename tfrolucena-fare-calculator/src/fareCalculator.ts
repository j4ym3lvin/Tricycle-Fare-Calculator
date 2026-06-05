export type TripType = "REGULAR" | "SPECIAL";
export type PassengerType =
  | "REGULAR"
  | "STUDENT"
  | "SENIOR"
  | "PWD";

export function calculateFare(
  distanceKm: number,
  tripType: TripType,
  passengerType: PassengerType
) {
  const discounted = passengerType !== "REGULAR";

  let baseFare = 0;
  let additionalRate = 0;

  if (tripType === "REGULAR") {
    baseFare = discounted ? 16 : 20;
    additionalRate = discounted ? 4 : 5;
  } else {
    baseFare = discounted ? 48 : 60;
    additionalRate = discounted ? 8 : 10;
  }

  const extraKm = Math.max(0, Math.ceil(distanceKm - 2));
  const additionalFare = extraKm * additionalRate;
  const totalFare = baseFare + additionalFare;

  return {
    baseFare,
    extraKm,
    additionalRate,
    additionalFare,
    totalFare,
  };
}