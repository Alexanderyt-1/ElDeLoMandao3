import { useState } from "react";

export default function App() {
  const [started, setStarted] = useState(false);
  const [fade, setFade] = useState(false);
  const [form, setForm] = useState({
    servicio: "",
    origen: "",
    destino: "",
    carga: "",
    ayudantes: "no",
    personas: "",
    parada: "no",
    vehiculo: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const startApp = () => {
    setFade(true);
    setTimeout(() => setStarted(true), 600);
  };

  const encode = (text: string) => encodeURIComponent(text || "");

  const whatsappMessage = `Hola, quiero solicitar un servicio:%0A
Servicio: ${form.servicio}%0A
Vehículo: ${form.vehiculo}%0A
Origen: ${form.origen}%0A
Destino: ${form.destino}%0A
Detalles: ${form.carga || "N/A"}%0A
Personas: ${form.personas || "N/A"}%0A
Parada extra: ${form.parada}%0A
Ayudantes: ${form.ayudantes}`;

  const googleMaps = `https://www.google.com/maps/dir/?api=1&origin=${encode(
    form.origen
  )}&destination=${encode(form.destino)}`;

  const waze = `https://waze.com/ul?q=${encode(form.destino)}&navigate=yes`;

  const appleMaps = `https://maps.apple.com/?saddr=${encode(
    form.origen
  )}&daddr=${encode(form.destino)}`;

  const mostrarVehiculos = () => {
    if (!form.servicio) return null;

    if (form.servicio === "carga" || form.servicio === "mudanza") {
      return (
        <select
          style={styles.input}
          onChange={(e) => handleChange("vehiculo", e.target.value)}
        >
          <option>Tipo de camión</option>
          <option value="ligero">Camión de carga ligera</option>
          <option value="pesado">Camión de carga pesada</option>
        </select>
      );
    }

    if (form.servicio === "envios") {
      return (
        <select
          style={styles.input}
          onChange={(e) => handleChange("vehiculo", e.target.value)}
        >
          <option>Tipo de transporte</option>
          <option value="motor">Motor (envíos en ciudad)</option>
          <option value="ligero">Camión ligero</option>
        </select>
      );
    }

    if (
      form.servicio === "privado" ||
      form.servicio === "aeropuerto" ||
      form.servicio === "viajes" ||
      form.servicio === "eventos"
    ) {
      return (
        <select
          style={styles.input}
          onChange={(e) => handleChange("vehiculo", e.target.value)}
        >
          <option>Tipo de vehículo</option>
          <option value="jeepeta">Jeepeta</option>
        </select>
      );
    }

    return null;
  };

  return (
    <div style={styles.container}>
      {!started && (
        <div
          style={{
            ...styles.hero,
            opacity: fade ? 0 : 1,
            transition: "opacity 0.6s",
          }}
        >
          <div style={styles.overlay} />

          <div style={styles.heroContent}>
            <h1 style={styles.title}>ElDeLoMandao</h1>
            <p style={styles.subtitle}>
              Responsabilidad • Puntualidad • Confianza
            </p>
            <p style={{ color: "#fff", marginBottom: 20 }}>
              Transporte y envíos dentro y fuera de la ciudad
            </p>
            <button style={styles.startBtn} onClick={startApp}>
              Empecemos
            </button>
          </div>
        </div>
      )}

      {started && (
        <div style={styles.formContainer}>
          <h2 style={styles.formTitle}>Solicita tu servicio 🚚</h2>

          <select
            onChange={(e) => handleChange("servicio", e.target.value)}
            style={styles.input}
          >
            <option>Selecciona servicio</option>
            <option value="carga">Transporte de carga</option>
            <option value="mudanza">Mudanza</option>
            <option value="envios">Envíos y mensajería</option>
            <option value="personal">Transporte de personal</option>
            <option value="aeropuerto">Viaje al aeropuerto</option>
            <option value="privado">Transporte privado</option>
            <option value="eventos">Transporte para eventos</option>
            <option value="viajes">Viajes fuera de la ciudad</option>
          </select>

          {mostrarVehiculos()}

          <input
            placeholder="Punto A (Origen)"
            style={styles.input}
            onChange={(e) => handleChange("origen", e.target.value)}
          />
          <input
            placeholder="Punto B (Destino)"
            style={styles.input}
            onChange={(e) => handleChange("destino", e.target.value)}
          />

          {(form.servicio === "carga" ||
            form.servicio === "mudanza" ||
            form.servicio === "envios") && (
            <>
              <input
                placeholder="¿Qué vas a transportar?"
                style={styles.input}
                onChange={(e) => handleChange("carga", e.target.value)}
              />
              <select
                onChange={(e) => handleChange("ayudantes", e.target.value)}
                style={styles.input}
              >
                <option value="no">Sin ayudantes</option>
                <option value="1">1 ayudante</option>
                <option value="2">2 ayudantes</option>
              </select>
            </>
          )}

          {(form.servicio === "privado" ||
            form.servicio === "aeropuerto" ||
            form.servicio === "viajes" ||
            form.servicio === "eventos") && (
            <>
              <input
                placeholder="¿Cuántas personas?"
                style={styles.input}
                onChange={(e) => handleChange("personas", e.target.value)}
              />
              <select
                onChange={(e) => handleChange("parada", e.target.value)}
                style={styles.input}
              >
                <option value="no">Sin parada extra</option>
                <option value="si">Con parada extra</option>
              </select>
            </>
          )}

          <a
            href={`https://wa.me/18090000000?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            style={styles.whatsappBtn}
          >
            Cotizar por WhatsApp
          </a>

          <a
            href={googleMaps}
            target="_blank"
            rel="noreferrer"
            style={styles.mapBtn}
          >
            Abrir en Google Maps 📍
          </a>

          <a href={waze} target="_blank" rel="noreferrer" style={styles.mapBtn}>
            Abrir en Waze 🚗
          </a>

          <a
            href={appleMaps}
            target="_blank"
            rel="noreferrer"
            style={styles.mapBtn}
          >
            Abrir en Apple Maps 🍎
          </a>
        </div>
      )}
    </div>
  );
}

const styles: any = {
  container: {
    fontFamily: "Arial",
    minHeight: "100vh",
    backgroundColor: "#fff",
  },
  hero: {
    position: "relative",
    height: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  heroContent: {
    position: "relative",
    textAlign: "center",
    color: "#fff",
  },
  title: {
    fontSize: "40px",
    fontWeight: "bold",
    color: "#FFD700",
  },
  subtitle: {
    marginBottom: 10,
  },
  startBtn: {
    padding: "12px 25px",
    fontSize: "16px",
    backgroundColor: "#FFD700",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  formContainer: {
    padding: 20,
    maxWidth: 400,
    margin: "auto",
    marginTop: 50,
    background:
      "linear-gradient(135deg, #000000 0%, #1a1a1a 40%, #FFD700 100%)",
    borderRadius: 15,
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
  },
  formTitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "#FFD700",
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    border: "none",
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  whatsappBtn: {
    display: "block",
    textAlign: "center",
    padding: 12,
    backgroundColor: "#25D366",
    color: "#fff",
    textDecoration: "none",
    borderRadius: 8,
    marginTop: 10,
  },
  mapBtn: {
    display: "block",
    textAlign: "center",
    padding: 12,
    backgroundColor: "#FFD700",
    color: "#000",
    textDecoration: "none",
    borderRadius: 8,
    marginTop: 10,
  },
};
