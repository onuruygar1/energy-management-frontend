import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [forecasts, setForecasts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("Sistem Hazır");

  // --- KPI ÖZET VERİLERİ (HESAPLANAN) ---
  const totalConsumption = forecasts.reduce((acc, curr) => acc + curr.predictedTotalKwh, 0);
  const totalSavings = recommendations.reduce((acc, curr) => acc + curr.potentialSavingCost, 0);
  const highUsageCount = forecasts.filter(f => f.predictedTotalKwh > 1.5).length;

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    axios.get("http://localhost:8080/api/forecast/1")
      .then(res => setForecasts(res.data || []))
      .catch(err => console.error(err));

    axios.get("http://localhost:8080/api/recommendations/1")
      .then(res => setRecommendations(res.data || []))
      .catch(err => console.error(err));
  };

  const executeAction = (url, msg) => {
    setLoading(true);
    setStatus(msg + "...");
    axios.post(url)
      .then(() => {
        setStatus("İşlem Başarılı ✅");
        refreshData();
        setLoading(false);
        setTimeout(() => setStatus("Sistem Hazır"), 3000);
      })
      .catch(() => {
        setStatus("Bağlantı Hatası ❌");
        setLoading(false);
      });
  };

  // İKONLAR (SVG)
  const IconCpu = () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>;
  const IconChart = () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>;
  const IconBrain = () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path></svg>;

  return (
    <div className="dashboard-container">
      
      {/* HEADER */}
      <div className="top-bar">
        <div className="brand">
          <h1>EMS Dashboard</h1>
          <span>Energy Management System v2.0 • {status}</span>
        </div>
        <div className="actions">
          <button className="btn btn-secondary" disabled={loading} onClick={() => executeAction("http://localhost:8080/api/simulation/start?houseId=1", "Simülasyon")}>
            <IconCpu /> Veri Üret
          </button>
          <button className="btn btn-secondary" disabled={loading} onClick={() => executeAction("http://localhost:8080/api/forecast/generate?houseId=1", "Tahmin")}>
            <IconChart /> Tahmin Et
          </button>
          <button className="btn btn-primary" disabled={loading} onClick={() => executeAction("http://localhost:8080/api/recommendations/generate?houseId=1", "Analiz")}>
            <IconBrain /> Analiz Başlat
          </button>
        </div>
      </div>

      {/* KPI KARTLARI (ÖZET) */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">TOPLAM TAHMİNİ TÜKETİM</div>
          <div className="stat-value">{totalConsumption.toFixed(2)} kWh</div>
          <div className="stat-trend trend-up">Gelecek 24 Saat</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">POTANSİYEL TASARRUF</div>
          <div className="stat-value">{totalSavings.toFixed(2)} TL</div>
          <div className="stat-trend trend-down">Kazanç Fırsatı</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">YÜKSEK TÜKETİM SAATLERİ</div>
          <div className="stat-value">{highUsageCount} Saat</div>
          <div className="stat-trend" style={{color:'#f59e0b'}}>Dikkat Gerektirir</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">AKTİF ÖNERİLER</div>
          <div className="stat-value">{recommendations.length} Adet</div>
          <div className="stat-trend" style={{color:'#3b82f6'}}>AI Tarafından Üretildi</div>
        </div>
      </div>

      {/* ANA İÇERİK GRID */}
      <div className="content-area">
        
        {/* SOL: DETAYLI TABLO */}
        <div className="panel panel-left">
          <div className="panel-header">
            <span className="panel-title">Saatlik Tüketim Detayı</span>
            <span style={{fontSize:'0.8rem', color:'#6b7280'}}>Son güncelleme: Şimdi</span>
          </div>
          <div className="scroll-view">
            <table className="pro-table">
              <thead>
                <tr>
                  <th>Zaman</th>
                  <th>Tahmin (kWh)</th>
                  <th>Analiz Durumu</th>
                </tr>
              </thead>
              <tbody>
                {forecasts.length === 0 ? (
                  <tr><td colSpan="3" style={{textAlign:'center', padding:'40px', color:'#9ca3af'}}>Veri görüntülemek için "Tahmin Et" butonuna basın.</td></tr>
                ) : (
                  forecasts.map((f) => (
                    <tr key={f.id}>
                      <td style={{fontWeight:'500'}}>{new Date(f.targetTime).getHours()}:00</td>
                      <td>{f.predictedTotalKwh.toFixed(2)}</td>
                      <td>
                        {f.predictedTotalKwh > 1.5 ? 
                          <span className="badge bg-red">YÜKSEK TÜKETİM</span> : 
                          <span className="badge bg-green">NORMAL</span>
                        }
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* SAĞ: ÖNERİLER */}
        <div className="panel panel-right">
          <div className="panel-header">
            <span className="panel-title">AI Aksiyon Önerileri</span>
          </div>
          <div className="scroll-view suggestion-list" style={{backgroundColor:'#f9fafb'}}>
            {recommendations.length === 0 ? (
              <div style={{textAlign:'center', padding:'40px', color:'#9ca3af', fontSize:'0.9rem'}}>
                Tasarruf önerisi bulunamadı.<br/>"Analiz Başlat" butonunu deneyin.
              </div>
            ) : (
              recommendations.map((rec) => (
                <div key={rec.id} className="suggestion-card">
                  <div className="sug-header">
                    <span className="sug-type">Fırsat</span>
                    <span className="sug-money">+{rec.potentialSavingCost.toFixed(2)} TL</span>
                  </div>
                  <div className="sug-body">{rec.message}</div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;