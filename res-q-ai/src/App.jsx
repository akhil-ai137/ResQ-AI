import { useState } from "react";

function App() {
  const [selectedDisaster, setSelectedDisaster] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [mapLink, setMapLink] = useState("");
  const[address, setAddress]=useState("");

  function getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          setLatitude(lat);
          setLongitude(lon);
          setMapLink(`https://www.google.com/maps?q=${lat},${lon}`);
          fetch(
  `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
)
  .then((response) => response.json())
  .then((data) => {
    setAddress(data.display_name);
  })
  .catch(() => {
    setAddress("Address not found");
  });
        },
        () => {
          alert("Unable to get your location.");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#eaf6ff",
        minHeight: "100vh",
        textAlign: "center",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "red" }}>🚨 ResQ AI</h1>

      <h2>AI Powered Disaster Response System</h2>

      <p>Select an emergency below</p>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setSelectedDisaster("fire")}
          style={{ margin: "10px", padding: "15px", fontSize: "18px" }}
        >
          🔥 Fire
        </button>

        <button
          onClick={() => setSelectedDisaster("flood")}
          style={{ margin: "10px", padding: "15px", fontSize: "18px" }}
        >
          🌊 Flood
        </button>

        <button
          onClick={() => setSelectedDisaster("earthquake")}
          style={{ margin: "10px", padding: "15px", fontSize: "18px" }}
        >
          🌍 Earthquake
        </button>

        <button
          onClick={() => setSelectedDisaster("cyclone")}
          style={{ margin: "10px", padding: "15px", fontSize: "18px" }}
        >
          🌪️ Cyclone
        </button>
      </div>

      <button
        onClick={getLocation}
        style={{
          marginTop: "20px",
          padding: "15px 25px",
          fontSize: "18px",
          backgroundColor: "#2196F3",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        📍 Detect My Location
      </button>

      <hr style={{ margin: "30px 0" }} />

      <h2>📞 Emergency Contact Numbers</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
          marginTop: "20px",
        }}
        >
          <a href="tel:112">
          <button style={{ padding: "10px 20px", width: "250px" }}>
            🆘 National Emergency - 112
          </button>
        </a>

        <a href="tel:108">
          <button style={{ padding: "10px 20px", width: "250px" }}>
            🚑 Ambulance - 108
          </button>
        </a>

        <a href="tel:101">
          <button style={{ padding: "10px 20px", width: "250px" }}>
            🔥 Fire - 101
          </button>
        </a>

        <a href="tel:100">
          <button style={{ padding: "10px 20px", width: "250px" }}>
            👮 Police - 100
          </button>
        </a>
      </div>

      <div
        style={{
          marginTop: "40px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "650px",
          marginLeft: "auto",
          marginRight: "auto",
          boxShadow: "0px 0px 10px gray",
        }}
      >
        {selectedDisaster === "" && (
          <h3>Please select an emergency.</h3>
        )}

        {selectedDisaster === "fire" && (
          <>
            <h2>🔥 Fire Emergency</h2>
            <p>📞 Emergency Number: 101 / 112</p>
            <p>🚶 Move to a safe place.</p>
            <p>🚫 Don't use elevators.</p>
          </>
        )}

        {selectedDisaster === "flood" && (
          <>
            <h2>🌊 Flood Emergency</h2>
            <p>📞 Emergency Number: 112</p>
            <p>⬆️ Move to higher ground.</p>
            <p>⚡ Stay away from electric wires.</p>
          </>
        )}

        {selectedDisaster === "earthquake" && (
          <>
            <h2>🌍 Earthquake Emergency</h2>
            <p>🛡️ Drop, Cover and Hold.</p>
            <p>🏃 Move to an open area after shaking stops.</p>
          </>
        )}

        {selectedDisaster === "cyclone" && (
          <>
            <h2>🌪️ Cyclone Emergency</h2>
            <p>🏠 Stay indoors.</p>
            <p>📻 Listen to official weather updates.</p>
          </>
        )}
        {latitude && longitude && (
  <div
    style={{
      marginTop: "30px",
      backgroundColor: "#f5f5f5",
      padding: "20px",
      borderRadius: "10px",
    }}
  >
    <h3>📍 Your Current Location</h3>

    <p>
      <strong>Latitude:</strong> {latitude}
    </p>

    <p>
      <strong>Longitude:</strong> {longitude}
    </p>
    <p>
      <strong>📍Address</strong>
    </p>
    <p>{address}</p>
    <p>
      <strong>Longitude:</strong>{longitude}
    </p>
    <iframe
      title="Current Location"
      width="100%"
      height="350"
      style={{
        border: "0",
        borderRadius: "10px",
        marginTop: "15px",
      }}
      loading="lazy"
      src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
    ></iframe>

    <br />
    <br />

    <a
      href={mapLink}
      target="_blank"
      rel="noreferrer"
      style={{
        display: "inline-block",
        backgroundColor: "#4CAF50",
        color: "white",
        padding: "12px 20px",
        textDecoration: "none",
        borderRadius: "8px",
        fontWeight: "bold",
      }}
    >
      🌍 Open in Google Maps
    </a>
  </div>
        )}
        </div>
        </div>
  );
}
export default App;
        
        
    
