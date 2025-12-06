export function RideItem({ ride }) {
  const rideFormatted =
    (ride.duration / 60).toFixed(2).replace(".", "h ") + "m";

  return (
    <ul className="ride-item">
      <h3>{ride.date}</h3>
      <li>
        <strong>Time:</strong> {ride.time}
      </li>
      <li>
        <strong>Bike: </strong> {ride.bike}
      </li>
      <li>
        <strong>Duration:</strong> {rideFormatted}
      </li>
      <li>
        <strong>Distance:</strong> {ride.distanceKm} Km{" "}
      </li>
      <li>
        <strong>Elevation:</strong> {ride.elevationM} m
      </li>
      <li>
        <strong>Cycling Route:</strong> {ride.routeName}{" "}
      </li>
    </ul>
  );
}
