import { useState } from "react";
import "./App.css";
import tfroSeal from "./assets/tfro-seal.png";
import { landmarks } from "./data/landmarks";
import { savedRoutes } from "./data/routes";

type TripType = "regular" | "special";
type PassengerType = "regular" | "discounted";

export default function App() {
  const [tripType, setTripType] = useState<TripType>("regular");
  const [passengerType, setPassengerType] = useState<PassengerType>("regular");
  const [distance, setDistance] = useState("");
  const [showOrdinance, setShowOrdinance] = useState(false);
  const [showHotline, setShowHotline] = useState(false);
  const [originId, setOriginId] = useState("");
  const [destinationId, setDestinationId] = useState("");
  const selectedRoute = savedRoutes.find(
    (route) =>
      (route.from === originId && route.to === destinationId) ||
      (route.from === destinationId && route.to === originId)
  );

  const selectedRouteDistance = selectedRoute?.distanceKm ?? 0;
  const finalDistance = selectedRouteDistance || Number(distance) || 0;
  const originPlace = landmarks.find((place) => place.id === originId);
  const destinationPlace = landmarks.find((place) => place.id === destinationId); 

  const km = finalDistance;

  const fareRules = {
    regular: {
      regular: { baseKm: 2, baseFare: 20, additionalFare: 5 },
      discounted: { baseKm: 2, baseFare: 16, additionalFare: 4 },
    },
    special: {
      regular: { baseKm: 2, baseFare: 60, additionalFare: 10 },
      discounted: { baseKm: 2, baseFare: 48, additionalFare: 8 },
    },
  };

  const rule = fareRules[tripType][passengerType];
  const additionalKm = Math.max(0, Math.ceil(km - rule.baseKm));
  const totalFare =
    km <= 0 ? 0 : rule.baseFare + additionalKm * rule.additionalFare;

  return (
    <div className="app">
      <main className="container">
        <section className="hero">
          <div className="heroTop">
            <img src={tfroSeal} alt="TFRO Lucena seal" className="heroLogo" />

            <div className="heroOffice">
              <h2>Tricycle Franchising and Regulatory Office</h2>
              <p>City Government of Lucena</p>
            </div>
          </div>
          <div className="heroMain">
            <h1>TRICYCLE FARE CALCULATOR</h1>

            <p className="ordinanceNote">
              Based on Ordinance No. 2914 Series of 2025
              <button
                type="button"
                className="infoButton"
                onClick={() => setShowOrdinance(true)}
                aria-label="View ordinance fare details"
              >
                i
              </button>
            </p>
          </div>
        </section>

        <section className="card">
          <h1>Uri ng byahe</h1>

          <div className="optionGrid">
            <button
              className={`optionCard ${tripType === "regular" ? "active" : ""}`}
              onClick={() => setTripType("regular")}
              type="button"
            >
              <strong>Regular na byahe</strong>
              <span>Per Passenger Basis</span>
              <span>Shared-ride o sakay na may kasabay</span>
              <span>Lahat ng rumble o hindi galing sa pila</span>
              
            </button>

            <button
              className={`optionCard ${tripType === "special" ? "active" : ""}`}
              onClick={() => setTripType("special")}
              type="button"
            >
              <strong>Espesyal na byahe</strong>
              <span>Per trip basis</span>
              <span>Nagmula sa terminal</span>
              <span>Arkila o pribadong byahe</span>
              <span>May bigat o madaming bagahe/ bawal mag sabay ng pasahero</span>
            </button>
          </div>
        </section>

        <section className="card">
          <h1>Uri ng Pasahero</h1>

          <div className="optionGrid">
            <button
              className={`optionCard ${
                passengerType === "regular" ? "active" : ""
              }`}
              onClick={() => setPassengerType("regular")}
              type="button"
            >
              <strong>Regular Passenger</strong>
              <span>Standard passenger rate</span>
            </button>

            <button
              className={`optionCard ${
                passengerType === "discounted" ? "active" : ""
              }`}
              onClick={() => setPassengerType("discounted")}
              type="button"
            >
              <strong>Student / Senior / PWD</strong>
              <span>Discounted passenger rate</span>
            </button>
          </div>
        </section>

        <section className="card">
          <h1>Ruta ng Pupuntahan</h1>

          <label className="inputLabel" htmlFor="origin">
            Pinagmulang Lugar (Origin)
          </label>
          <select
            id="origin"
            value={originId}
            onChange={(e) => {
              setOriginId(e.target.value);
              setDistance("");
            }}
          >
            <option value="">Select origin</option>
            {landmarks.map((place) => (
              <option key={place.id} value={place.id}>
                {place.name} — {place.barangay}
              </option>
            ))}
          </select>

          <label className="inputLabel" htmlFor="destination">
            Pupuntahang Lugar (Destination)
          </label>
          <select
            id="destination"
            value={destinationId}
            onChange={(e) => {
              setDestinationId(e.target.value);
              setDistance("");
            }}>
            <option value="">Select destination</option>
            {landmarks.map((place) => (
              <option key={place.id} value={place.id}>
                {place.name} — {place.barangay}
              </option>
            ))}
          </select>
            {originId && destinationId && (
              <div className={selectedRoute ? "routeFound" : "routeNotFound"}>
                {selectedRoute ? (
                <div className="routeMiniSummary">
                  <strong>{originPlace?.name}</strong>
                  <span>to</span>
                  <strong>{destinationPlace?.name}</strong>
                  <p>The Distance is: {selectedRoute.distanceKm} km</p>
                </div>
                ) : (
                  <p>
                    Route distance not saved yet. Please enter the distance manually below.
                  </p>
                )}
              </div>
            )}


          <p className="routeHint">
            If the route is not found, you can still enter distance manually below ↓.
          </p>
        </section>

        <section className="card">
          <h1>Distance</h1>

          <label className="inputLabel" htmlFor="distance">
            Enter distance in kilometers
          </label>

          <input
            id="distance"
            type="number"
            min="0"
            step="0.1"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            placeholder="Example: 3.5"
          />
        </section>

        <section className="fareCard">
          <p>Kabuuan na Pamasahe</p>
          <h2>₱{totalFare.toFixed(2)}</h2>

          <div className="fareBreakdown">
            <span>Base Fare</span>
            <strong>₱{km <= 0 ? "0.00" : rule.baseFare.toFixed(2)}</strong>
          </div>

          <div className="fareBreakdown">
            <span>Additional KM</span>
            <strong>{additionalKm} km</strong>
          </div>

          <div className="fareBreakdown">
            <span>Additional Fare</span>
            <strong>
              ₱{km <= 0 ? "0.00" : (additionalKm * rule.additionalFare).toFixed(2)}
            </strong>
          </div>
        </section>
        <div className="report">
        <h2 className="h2"> May gustong i-report?</h2>
        </div>
        <button
          type="button"
          className="hotlineButton"
          onClick={() => setShowHotline(true)}
        >
          Contact TFRO - Lucena
        </button>

        <footer className="footer">
          Developed by: Jay, Rea, & Ivhel, 2026
        </footer>
      </main>

      {showOrdinance && (
        <div className="modalOverlay" onClick={() => setShowOrdinance(false)}>
          <div className="modalCard" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modalClose"
              onClick={() => setShowOrdinance(false)}
              aria-label="Close ordinance details"
            >
              ×
            </button>

            <h2>Ordinance No. 2914</h2>
            <p className="modalSubtext">
              Official fare matrix used by the TFRO Lucena Tricycle Fare
              Calculator.
            </p>

            <div className="modalSection">
              <h3>Regular Trip</h3>
              <p>Regular Passenger: ₱20 first 2 km, ₱5 per additional km</p>
              <p>Student / Senior / PWD: ₱16 first 2 km, ₱4 per additional km</p>
            </div>

            <div className="modalSection">
              <h3>Espesyal Trip</h3>
              <p>Special Passenger: ₱60 first 2 km, ₱10 per additional km</p>
              <p>Special Student / Senior / PWD: ₱48 first 2 km, ₱8 per additional km</p>
            </div>
            <h3>Source: </h3>
              <a
                className="contactLink"
                href="https://www.facebook.com/share/p/18yfET9455/"
                target="_blank"
                rel="noreferrer"
              >
                City Ordinance No. 2914, Series of 2025 <br />Tricycle Fare Matrix
              </a>
          </div>
        </div>
      )}
      {showHotline && (
        <div className="modalOverlay" onClick={() => setShowHotline(false)}>
          <div className="modalCard" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modalClose"
              onClick={() => setShowHotline(false)}
              aria-label="Close hotline"
            >
              ×
            </button>

            <h2>Contact TFRO - Lucena</h2>
            <p className="modalSubtext">
              For tricycle fare concerns, complaints, or inquiries.
            </p>
            <div className="modalSection">
              <h3>📞Contact Numbers</h3>
              <a className="contactLink" href="tel:09395471681">
                0939 547 1681
                <br />
              </a>
              <a className="contactLink" href="tel:09684470556">
                0968 447 0556
              </a>
              <h3>💬Facebook or Messenger</h3>
              <a
                className="contactLink"
                href="https://www.facebook.com/lucenacitytfro"
                target="_blank"
                rel="noreferrer"
              >
                Lucena City Tricycle Franchising and Regulatory Office
              </a>
              <h3>📍Magpunta sa Aming Opisina</h3>
              <a
                className="contactLink"
                href="https://maps.app.goo.gl/inFeB6j5UDaJfNpr5"
                target="_blank"
                rel="noreferrer"
              >
                TFRO - Lucena Office Location
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}