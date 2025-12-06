import { useState } from "react";
import { RideForm } from "./RideForm";
import { RideList } from "./RideList";
import { Summary } from "./Summary";

const rideData = [
  {
    id: 1,
    date: "2025-10-02",
    time: "12:00",
    bike: "Pardus",
    duration: 204.7,
    distanceKm: 50,
    elevationM: 264,
    routeName: "Coastal Route",
  },
  {
    id: 2,
    date: "2025-10-29",
    time: "16:00",
    bike: "Van Rysel",
    duration: 125.85,
    distanceKm: 30.11,
    elevationM: 101,
    routeName: "Shekou",
  },
];

export default function App() {
  const [rides, setRides] = useState(rideData);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [bikeForm, setBikeForm] = useState({
    id: crypto.randomUUID(),
    date: "",
    time: "",
    bike: "",
    duration: 0,
    distanceKm: 0,
    elevationM: 0,
    routeName: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    const newRide = {
      id: rides[rides.length - 1].id + 1,
      date: bikeForm.date,
      time: bikeForm.time,
      bike: bikeForm.bike,
      duration: bikeForm.duration,
      distanceKm: bikeForm.distanceKm,
      elevationM: bikeForm.elevationM,
      routeName: bikeForm.routeName,
    };

    const newRideData = Object.values(newRide);
    if (newRideData.includes("")) return;
    setRides((rides) => [...rides, newRide]);

    handleClear();
  }

  function handleClear() {
    setBikeForm({
      id: crypto.randomUUID(),
      date: "",
      time: "",
      bike: "",
      duration: 0,
      distanceKm: 0,
      elevationM: 0,
      routeName: "",
    });
  }

  return (
    <div className="app">
      <h1> Your Ride 🚴🏻‍♀️</h1>
      <div className={`main-area ${isFormOpen ? "form-open" : ""}`}>
        <RideForm
          isFormOpen={isFormOpen}
          onToggle={() => setIsFormOpen((v) => !v)}
          rides={rides}
          onRides={setRides}
          onSubmit={handleSubmit}
          bikeForm={bikeForm}
          onBikeForm={setBikeForm}
          onClear={handleClear}
        />
        <RideList rides={rides} onSubmit={handleSubmit} />
        <Summary rides={rides} />
      </div>
    </div>
  );
}
