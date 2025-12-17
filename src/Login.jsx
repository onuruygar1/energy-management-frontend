import { useState } from "react";
import axios from "axios";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    axios.post("http://localhost:8080/api/auth/login", {
      username: username,
      password: password
    })
    .then((res) => {
      onLogin(res.data);
    })
    .catch(() => {
      setError("Giriş başarısız! Bilgilerinizi kontrol edin.");
      setLoading(false);
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        {/* --- KARTIN ÜST (KOYU) KISMI --- */}
        <div style={styles.header}>
          <div style={styles.logoContainer}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 style={styles.title}>Hoşgeldiniz</h2>
          <p style={styles.subtitle}>EMS (Houses) sistemine giriş yapın</p>
        </div>

        {/* --- FORM KISMI --- */}
        <div style={styles.formContainer}>
          {error && <div style={styles.errorMessage}>{error}</div>}

          <form onSubmit={handleLogin}>
            
            {/* Kullanıcı Adı Input (DÜZELTİLDİ) */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Kullanıcı Adı</label>
              <input 
                type="text" 
                placeholder="Örn: admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            {/* Şifre Input */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Şifre</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            <button 
              type="submit" 
              style={loading ? styles.buttonDisabled : styles.button}
              disabled={loading}
            >
              {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
            </button>

          </form>

          <div style={styles.footer}>
            <span style={{color: '#6b7280'}}>Hesabınız yok mu? </span>
            <a href="#" style={styles.link}>Kayıt Ol</a>
          </div>
        </div>

      </div>
    </div>
  );
};

// --- CSS STİLLERİ ---
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    fontFamily: "'Segoe UI', sans-serif"
  },
  card: {
    width: "400px",
    backgroundColor: "white",
    borderRadius: "16px",
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
    overflow: "hidden"
  },
  header: {
    backgroundColor: "#111827",
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center"
  },
  logoContainer: {
    width: "48px",
    height: "48px",
    backgroundColor: "#10b981",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "16px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.3)"
  },
  title: {
    color: "white",
    margin: "0 0 8px 0",
    fontSize: "1.5rem",
    fontWeight: "bold"
  },
  subtitle: {
    color: "#9ca3af",
    margin: 0,
    fontSize: "0.95rem"
  },
  formContainer: {
    padding: "30px"
  },
  errorMessage: {
    backgroundColor: "#fee2e2",
    color: "#ef4444",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "0.9rem",
    textAlign: "center"
  },
  inputGroup: {
    marginBottom: "20px"
  },
  label: {
    display: "block",
    marginBottom: "8px",
    color: "#374151",
    fontWeight: "600",
    fontSize: "0.9rem"
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s"
  },
  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.2s",
    marginTop: "10px"
  },
  buttonDisabled: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#6ee7b7",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    cursor: "wait",
    marginTop: "10px"
  },
  footer: {
    marginTop: "24px",
    textAlign: "center",
    fontSize: "0.9rem"
  },
  link: {
    color: "#10b981",
    textDecoration: "none",
    fontWeight: "600"
  }
};

export default Login;