import React, { useState } from "react";

export default function App() {

  function NegativeAir() {
    const [length, setLength] = useState("");
    const [width, setWidth] = useState("");
    const [height, setHeight] = useState("");
    const [ach, setAch] = useState(6);
    const [cfmPerMachine, setCfmPerMachine] = useState(2000);
    const [result, setResult] = useState(null);

    const input = {
      width: "100%",
      padding: "10px 12px",
      borderRadius: 8,
      border: "1px solid #cfd8e3",
      marginTop: 5,
      boxSizing: "border-box"
    };

    const row = {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 15,
      marginTop: 10
    };

    const rowTwo = {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 15,
      marginTop: 15
    };

    const calc = () => {
      const vol = Number(length || 0) * Number(width || 0) * Number(height || 0);
      const baseCFM = (vol * Number(ach)) / 60;
      const requiredCFM = baseCFM * 1.1;
      const machines = Math.ceil(requiredCFM / Number(cfmPerMachine || 1));
      setResult({ vol, requiredCFM: Math.round(requiredCFM), machines });
    };

    return (
      <div style={{ background: "white", padding: 25, borderRadius: 12, boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
        <h2>Negative Air Calculator</h2>
        <p style={{ fontSize: 12, color: "#6c8bbd", marginTop: 5 }}>
          *Calculations include a 10% safety margin for real-world conditions.
        </p>

        <div style={row}>
          <div>
            <label>Length (ft)</label>
            <input value={length || ""} onChange={(e) => setLength(e.target.value)} style={input} />
          </div>
          <div>
            <label>Width (ft)</label>
            <input value={width || ""} onChange={(e) => setWidth(e.target.value)} style={input} />
          </div>
          <div>
            <label>Height (ft)</label>
            <input value={height || ""} onChange={(e) => setHeight(e.target.value)} style={input} />
          </div>
        </div>

        <div style={rowTwo}>
          <div>
            <label>Air Changes / Hour</label>
            <input
              value={ach}
              min={6}
              onChange={(e) => setAch(Math.max(6, Number(e.target.value)))}
              style={input}
            />
          </div>
          <div>
            <label>CFM per Machine</label>
            <input
              value={cfmPerMachine}
              onChange={(e) => setCfmPerMachine(e.target.value)}
              style={input}
            />
          </div>
        </div>

        <button
          onClick={calc}
          style={{ marginTop: 20, padding: "12px 18px", background: "#1f3a5f", color: "white", border: "none", borderRadius: 10 }}
        >
          Calculate
        </button>

        {result && (
          <div style={{ marginTop: 20 }}>
            <p><strong>Volume:</strong> {result.vol} ft³</p>
            <p><strong>Required CFM:</strong> {result.requiredCFM}</p>
            <p><strong>Machines Needed:</strong> {result.machines}</p>
          </div>
        )}
      </div>
    );
  }

  const [activeTab, setActiveTab] = useState("walls");
  const [projectTitle, setProjectTitle] = useState("");

  const [walls, setWalls] = useState([
    { length: "", hasDoors: false, doors: [] }
  ]);

  const [corners, setCorners] = useState({ fixed: "", flex: "" });
  const [results, setResults] = useState(null);
  const [customItems, setCustomItems] = useState([{ name: "", qty: "" }]);

  const inputStyle = {
    width: "100%",
    maxWidth: "150px",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #cfd8e3",
    fontSize: 14,
    marginTop: 5
  };

  const fullInput = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #cfd8e3",
    fontSize: 14,
    marginTop: 5,
    boxSizing: "border-box"
  };

  const buttonStyle = {
    padding: "12px 18px",
    background: "#1f3a5f",
    color: "white",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: "bold"
  };

  const secondaryButton = {
    ...buttonStyle,
    background: "#4a6fa5"
  };

  const tabStyle = (tab) => ({
    padding: "10px 16px",
    cursor: "pointer",
    borderBottom: activeTab === tab ? "3px solid #1f3a5f" : "3px solid transparent",
    fontWeight: activeTab === tab ? "bold" : "normal"
  });

  const addWall = () => {
    setWalls([...walls, { length: "", hasDoors: false, doors: [] }]);
  };

  const updateWallLength = (index, value) => {
    const updated = [...walls];
    updated[index].length = value === "" ? "" : Number(value);
    setWalls(updated);
  };

  const calculateProject = () => {
    let totalLF = 0;
    walls.forEach(w => totalLF += Number(w.length || 0));
    setResults({ totalLF });
  };

  return (
    <div style={{ fontFamily: "Arial", background: "#f4f6f9", minHeight: "100vh", padding: 20 }}>
      <div style={{ maxWidth: 1000, margin: "auto" }}>

        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <h1 style={{ color: "#1f3a5f", marginBottom: 5 }}>Temporary Wall Systems Estimator</h1>
            <p style={{ color: "#6c8bbd", marginTop: 0 }}>Enter your project details below</p>
          </div>
          <img src="/logo.png" style={{ height: 50 }} />
        </div>

        {/* TABS */}
        <div style={{ display: "flex", gap: 30, marginBottom: 25, borderBottom: "2px solid #e3eaf3" }}>
          <div style={tabStyle("walls")} onClick={() => setActiveTab("walls")}>Walls</div>
          <div style={tabStyle("air")} onClick={() => setActiveTab("air")}>Negative Air</div>
          <div style={tabStyle("pricing")} onClick={() => setActiveTab("pricing")}>Pricing</div>
        </div>

        {/* WALLS TAB */}
        {activeTab === "walls" && (
          <div style={{ background: "white", padding: 25, borderRadius: 12, boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
            <h2>Project Name</h2>
            <input
              type="text"
              placeholder="Project Name"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              style={fullInput}
            />

            <h2 style={{ marginTop: 20 }}>Walls</h2>
            {walls.map((wall, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <label style={{ fontWeight: "bold" }}>Wall {i + 1} (LF)</label>
                </div>

                <input
                  placeholder="Length (LF)"
                  value={wall.length || ""}
                  onChange={(e) => updateWallLength(i, e.target.value)}
                  style={inputStyle}
                />

                {/* Door Toggle */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                  <span style={{ fontWeight: "bold" }}>Has Door</span>
                  <div
                    onClick={() => {
                      const updated = [...walls];
                      updated[i].hasDoors = !updated[i].hasDoors;
                      if (updated[i].hasDoors) {
                        updated[i].doors = [{ width: 3, type: "Standard" }];
                      } else {
                        updated[i].doors = [];
                      }
                      setWalls(updated);
                    }}
                    style={{ width: 50, height: 26, background: wall.hasDoors ? "#1f3a5f" : "#ccc", borderRadius: 20, position: "relative", cursor: "pointer" }}
                  >
                    <div
                      style={{ width: 22, height: 22, background: "white", borderRadius: "50%", position: "absolute", top: 2, left: wall.hasDoors ? 26 : 2 }}
                    />
                  </div>
                </div>

                {/* Doors */}
                {wall.hasDoors && (wall.doors || []).map((door, dIndex) => (
                  <div key={dIndex} style={{ display: "flex", gap: 10, marginTop: 8 }}>
                    <select
                      value={door.width}
                      onChange={(e) => {
                        const updated = [...walls];
                        updated[i].doors[dIndex].width = Number(e.target.value);
                        setWalls(updated);
                      }}
                      style={inputStyle}
                    >
                      <option value={3}>3 ft</option>
                      <option value={4}>4 ft</option>
                      <option value={6}>6 ft</option>
                      <option value={8}>8 ft</option>
                    </select>

                    <select
                      value={door.type}
                      onChange={(e) => {
                        const updated = [...walls];
                        updated[i].doors[dIndex].type = e.target.value;
                        setWalls(updated);
                      }}
                      style={inputStyle}
                    >
                      <option value="Standard">Standard</option>
                      <option value="Sliding">Sliding</option>
                      <option value="Double">Double</option>
                    </select>
                  </div>
                ))}

                {wall.hasDoors && (
                  <button
                    style={{ ...secondaryButton, marginTop: 8 }}
                    onClick={() => {
                      const updated = [...walls];
                      updated[i].doors.push({ width: 3, type: "Standard" });
                      setWalls(updated);
                    }}
                  >
                    + Add Door
                  </button>
                )}
              </div>
            ))}

            <button onClick={addWall} style={{ ...buttonStyle, marginTop: 15 }}>+ Add Wall</button>

            <h2 style={{ marginTop: 20 }}>Corners</h2>
            <div style={{ display: "flex", gap: 20 }}>
              <input placeholder="Fixed Qty #" style={inputStyle} />
              <input placeholder="Flex Qty #" style={inputStyle} />
            </div>

            <h2 style={{ marginTop: 20 }}>Custom Items</h2>
            {customItems.map((item, index) => (
              <div key={index} style={{ display: "flex", gap: 10 }}>
                <input
                  placeholder="Item Name"
                  value={item.name}
                  onChange={(e) => {
                    const updated = [...customItems];
                    updated[index].name = e.target.value;
                    setCustomItems(updated);
                  }}
                  style={inputStyle}
                />
                <input
                  placeholder="Qty #"
                  value={item.qty || ""}
                  onChange={(e) => {
                    const updated = [...customItems];
                    updated[index].qty = e.target.value;
                    setCustomItems(updated);
                  }}
                  style={inputStyle}
                />
              </div>
            ))}

            <button
              style={{ ...secondaryButton, marginTop: 10 }}
              onClick={() => setCustomItems([...customItems, { name: "", qty: "" }])}
            >
              + Add Item
            </button>

            <button
              onClick={calculateProject}
              style={{ ...buttonStyle, marginTop: 20, width: "100%" }}
            >
              Calculate Project
            </button>

            {results && (
              <div style={{ marginTop: 20 }}>
                <strong>Total LF: {results.totalLF}</strong>
              </div>
            )}
          </div>
        )}

        {/* NEGATIVE AIR */}
        {activeTab === "air" && (
          <NegativeAir />
        )}

        {/* PRICING */}
        {activeTab === "pricing" && (
          <div>
            <h2>Pricing</h2>
            <p>Coming soon</p>
          </div>
        )}

      </div>
    </div>
  );
}
