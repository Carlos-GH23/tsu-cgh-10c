import { useState } from "react";

function App() {
  const [loading, setLoading] = useState(false);

  const handleFetchMessage = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8081/api/hola");
      const data = await response.json();
      console.log("Respuesta del servidor:", data);
      console.log("Mensaje:", data.mensaje);
    } catch (error) {
      console.error("Error al conectar con el servidor:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body text-center p-4">
              <h1 className="mb-4">Conexión con Backend</h1>
              <button
                onClick={handleFetchMessage}
                disabled={loading}
                className="btn btn-primary"
              >
                {loading ? "Cargando..." : "Obtener Hola Mundo"}
              </button>
              <p className="text-muted mt-3">
                Abre la consola (F12) para ver el mensaje
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
