export function Summary({ rides }) {
  const averageDuration =
    (rides.reduce((acc, curr) => acc + curr.duration, 0) / rides.length / 60)
      .toFixed(2)
      .replace(".", "h ") + "m";

  const totalDistance = rides.reduce(
    (acc, curr) => acc + (Number(curr.distanceKm) || 0),
    0
  );

  return (
    <div className="summary">
      <h2>Summary 📃 </h2>
      <ul>
        <li>
          <strong>Total rides:</strong> {rides.length}
        </li>
        <li>
          <strong>Total distance:</strong>
          {totalDistance.toFixed(2)} km
        </li>
        <li>
          <strong>Average duration:</strong>
          {averageDuration}
        </li>
      </ul>
    </div>
  );
}
