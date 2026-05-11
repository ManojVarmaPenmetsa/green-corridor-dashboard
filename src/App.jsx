import "./App.css";

function App() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>Green Corridor</h2>

        <ul>
          <li>Dashboard</li>
          <li>Traffic</li>
          <li>Emergency</li>
          <li>Analytics</li>
          <li>Alerts</li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Emergency Response Dashboard</h1>
            <p>Smart Traffic Management System</p>
          </div>

          <button className="status-btn">System Online</button>
        </header>

        <section className="cards">
          <div className="card">
            <h3>Active Emergencies</h3>
            <p>4</p>
          </div>

          <div className="card">
            <h3>Traffic Congestion</h3>
            <p>32%</p>
          </div>

          <div className="card">
            <h3>Signals Controlled</h3>
            <p>18</p>
          </div>

          <div className="card">
            <h3>Response Time</h3>
            <p>4.2 min</p>
          </div>
        </section>

        <section className="map-alerts">
          <div className="map">
            <h2>Live Traffic Map</h2>

            <div className="map-box">
              <div className="ambulance">🚑 Ambulance</div>
              <div className="traffic">Traffic</div>
              <div className="corridor"></div>
            </div>
          </div>

          <div className="alerts">
            <h2>Live Alerts</h2>

            <div className="alert">
              Ambulance detected near Junction A
            </div>

            <div className="alert">
              Green corridor activated
            </div>

            <div className="alert">
              Signal 12 switched to GREEN
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;