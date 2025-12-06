import { RideItem } from "./RideItem";
import { useState } from "react";

export function RideList({ rides }) {
  const [sortBy, setSortBy] = useState("date-new");

  let sortedRide = [...rides];

  if (sortBy === "date-new") {
    sortedRide.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  if (sortBy === "date-old") {
    sortedRide.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  if (sortBy === "duration-asc") {
    sortedRide.sort((a, b) => a.duration - b.duration);
  }

  if (sortBy === "duration-desc") {
    sortedRide.sort((a, b) => b.duration - a.duration);
  }

  if (sortBy === "distance-asc") {
    sortedRide = rides.sort((a, b) => a.distanceKm - b.distanceKm);
  }

  if (sortBy === "distance-desc") {
    sortedRide.sort((a, b) => b.distanceKm - a.distanceKm);
  }

  return (
    <section className="ride-list-section">
      <h2>Ride Activity 📊</h2>
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="date-new">Sort by date (New → Old)</option>
        <option value="date-old">Sort by date (Old → New)</option>
        <option value="duration-desc">Duration (High → Low)</option>
        <option value="duration-asc">Duration (Low → High)</option>
        <option value="distance-desc">Distance (High → Low)</option>
        <option value="distance-asc">Distance (Low → High)</option>
      </select>
      {sortedRide.map((ride) => (
        <RideItem ride={ride} key={ride.id} />
      ))}
      <div className="actions"></div>
    </section>
  );
}
