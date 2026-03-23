import { useEffect, useState } from "react";
import { checkHealth } from "../api/healthApi";
import { getPeople } from "../api/personApi";

function StatusPage() {
  const [health, setHealth] = useState(null);
  const [peopleCount, setPeopleCount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStatus() {
      setLoading(true);
      try {
        const [healthData, people] = await Promise.all([
          checkHealth(),
          getPeople()
        ]);
        setHealth(healthData);
        setPeopleCount(Array.isArray(people) ? people.length : 0);
      } catch {
        setHealth({ status: "error", database: "disconnected" });
        setPeopleCount(null);
      } finally {
        setLoading(false);
      }
    }
    fetchStatus();
  }, []);

  if (loading) {
    return (
      <section className="panel status-panel">
        <h2>Sistem Durumu</h2>
        <p>Yükleniyor...</p>
      </section>
    );
  }

  const isHealthy = health?.status === "ok";
  const dbConnected = health?.database === "connected";

  return (
    <section className="panel status-panel">
      <div className="panel-header">
        <h2>Sistem Durumu</h2>
        <p>API ve veritabanı bağlantı durumunu kontrol edin.</p>
      </div>

      <div className="status-grid">
        <div className={`status-card ${isHealthy ? "success" : "error"}`}>
          <span className="status-label">API</span>
          <strong>{isHealthy ? "Çalışıyor" : "Bağlantı Hatası"}</strong>
        </div>
        <div className={`status-card ${dbConnected ? "success" : "error"}`}>
          <span className="status-label">Veritabanı</span>
          <strong>{dbConnected ? "Bağlı" : "Bağlantı Yok"}</strong>
        </div>
        <div className="status-card info">
          <span className="status-label">Toplam Kayıt</span>
          <strong>{peopleCount !== null ? peopleCount : "—"}</strong>
        </div>
      </div>

      <div className="status-footer">
        <p>Son kontrol: {new Date().toLocaleTimeString("tr-TR")}</p>
      </div>
    </section>
  );
}

export default StatusPage;
