import { useState } from "react";

export function RideForm({
  isFormOpen = false,
  onToggle,
  onSubmit,
  bikeForm,
  onBikeForm,
  onClear,
}) {
  const [hasOtherBike, setHasOtherBike] = useState(false);
  const [hasOtherRoute, setHasOtherRoute] = useState(false);
  return (
    <>
      <div className="ride-form-toggle">
        <button
          type="button"
          className="button button--primary"
          aria-expanded={isFormOpen}
          aria-controls="ride-form"
          aria-pressed={isFormOpen}
          title={isFormOpen ? "Close add-ride form" : "Add a new ride"}
          onClick={() => onToggle && onToggle()}
        >
          {isFormOpen ? "✖ Close" : "➕ Add a ride"}
        </button>
      </div>

      <form
        id="ride-form"
        className={`ride-form${isFormOpen ? "ride-form--open" : ""}`}
        style={{ display: isFormOpen ? undefined : "none" }}
      >
        <h3>Date 📅 and Time 🕓 </h3>
        <input
          type="date"
          value={bikeForm.date}
          onChange={(e) =>
            onBikeForm((prev) => ({ ...prev, date: e.target.value }))
          }
        />
        <input
          type="time"
          value={bikeForm.time}
          onChange={(e) =>
            onBikeForm((prev) => ({ ...prev, time: e.target.value }))
          }
        />

        <h3>Bike 🚲</h3>
        <label htmlFor="bike-select"></label>
        <select
          id="bike-select"
          name="bike"
          value={bikeForm.bike}
          onChange={(e) => {
            const val = e.target.value;
            onBikeForm((prev) => ({ ...prev, bike: val }));
            setHasOtherBike(val === "");
          }}
        >
          <option disabled selected value="">
            Select a Bike
          </option>
          <option value="Pardus">Pardus</option>
          <option value="Van Rysel">Van Rysel</option>
          {/* <option value="">Other</option> */}
        </select>

        {/* {hasOtherBike && (
          <div id="custom-bike">
            <label htmlFor="custom-bike">Other:</label>
            <input
              type="text"
              id="custom-bike"
              name="custom_bike"
              placeholder="Bike name"
              value={bikeForm.bike}
              onChange={(e) =>
                onBikeForm((prev) => ({ ...prev, bike: e.target.value }))
              }
            ></input>
          </div>
        )} */}

        <h3>Duration ⏱️</h3>
        <label htmlFor="duration_value"></label>
        <input
          type="number"
          id="duration_value"
          name="duration_value"
          step="0.01"
          min="0"
          placeholder="00:00:00"
          aria-label="Duration value"
          value={bikeForm.duration}
          onChange={(e) =>
            onBikeForm((prev) => ({ ...prev, duration: e.target.value }))
          }
        />

        <h3>Distance 🛣️ </h3>
        <label htmlFor="distance_value"></label>
        <input
          type="number"
          id="distance_value"
          name="distance_value"
          step="0.05"
          min="0"
          placeholder="0.00km"
          aria-label="Distance value"
          value={bikeForm.distanceKm}
          onChange={(e) =>
            onBikeForm((prev) => ({ ...prev, distanceKm: e.target.value }))
          }
        />

        <h3>Elevation Gain 🚵🏻‍♀️</h3>
        <label htmlFor="elevation_value"></label>
        <input
          type="number"
          id="elevation_value"
          name="elevation_value"
          step="5"
          min="0"
          placeholder="0.00m"
          aria-label="Elevation value"
          value={bikeForm.elevationM}
          onChange={(e) =>
            onBikeForm((prev) => ({ ...prev, elevationM: e.target.value }))
          }
        />

        <h3>Cycling Route📍</h3>
        <div>
          <label htmlFor="route-select"></label>
          <select
            id="route-select"
            name="route"
            value={bikeForm.routeName}
            onChange={(e) => {
              const val = e.target.value;
              onBikeForm((prev) => ({ ...prev, routeName: val }));
              setHasOtherRoute(val === "");
            }}
          >
            <option disabled selected value="">
              Select a Route
            </option>
            <option value="Qianhai Bay">Qianhai Bay</option>
            <option value="Shekou">Shekou</option>
            <option value="Shenzhen Bay Park">Shenzhen Bay Park</option>
            <option value="Coastal Route">Coastal Route</option>
            {/* <option value="">Other</option> */}
          </select>
          {/* 
          {hasOtherRoute && (
            <div id="custom-route">
              <label htmlFor="custom-route">Other:</label>
              <input
                type="text"
                id="custom-location"
                name="custom_location"
                placeholder="Route name"
                value={bikeForm.routeName}
                onChange={(e) =>
                  onBikeForm((prev) => ({ ...prev, routeName: e.target.value }))
                }
              />
            </div>
          )} */}
        </div>

        <button type="submit" value="Submit" onClick={onSubmit}>
          Save Activity
        </button>
        <button type="button" onClick={onClear}>
          Clear Form
        </button>
      </form>
    </>
  );
}
