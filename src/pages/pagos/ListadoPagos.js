import { useEffect, useState } from "react";
import { api } from "../../service/apiRest";

const normalizarEstado = (estado) => {
  if (!estado) return "PENDIENTE";
  const s = String(estado).trim().toUpperCase();
  if (s === "PAGADO" || s === "PAGADO") return "PAGADO";
  if (s === "PENDIENTE" || s === "PENDIENTE") return "PENDIENTE";
  return "PENDIENTE";
};

export function ListadoPagos() {
  const [pagosList, setPagosList] = useState([]);
  const [pagoSeleccionado, setPagoSeleccionado] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagoEdit, setPagoEdit] = useState({});


  const handleDelete = async (id) => {
    if (window.confirm("¿Está seguro de eliminar este pago?")) {
      try {
        await api.delete(`/pagos/${id}`);
        setPagosList(pagosList.filter((p) => p.id !== id));
      } catch (err) {
        console.error(err);
        alert("Error al eliminar el pago");
      }
    }
  };

  const fetchPagos = async () => {
    try {
      const response = await api.get(`/pagos`, { params: { t: new Date().getTime() } });
      setPagosList(response.data);
    } catch (err) {
      setError("Error al cargar los pagos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPagos();
  }, []);

  useEffect(() => {
    if (pagoSeleccionado) {
      setShowModal(true);
      setPagoEdit({ ...pagoSeleccionado });
    }
  }, [pagoSeleccionado]);

  const handleSave = async () => {
    try {
      const payload = {
        status: pagoEdit.estado,
        tipo: pagoEdit.tipo,
        fechaActualizacion: pagoEdit.fechaPago,
      };
      const response = await api.patch(`/pagos/${pagoEdit.id}`, payload);
      console.log("Respuesta del servidor status:", response.status);
      if (response.status >= 200 && response.status < 300) {
        setShowModal(false);
        setPagoEdit({});
        setPagoSeleccionado(null);
        fetchPagos();
      } else {
        alert("Error al guardar el pago: " + response.status);
      }
    } catch (err) {
      console.error("Error al guardar pago:", err);
      alert("Error al guardar el pago: " + (err.response?.status || err.message));
    }
  };

  if (loading) return <p>cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="card">
      <div className="card-body">
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>nombre y apellido</th>
              <th>clase</th>
              <th>paga por</th>
              <th>fecha</th>
              <th>estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pagosList.map((pago) => (
              <tr key={pago.id}>
                <td>{pago.id}</td>
                <td>{pago.alumno?.nombre ?? "-"}</td>
                <td>{pago.clase ? pago.clase.nombre : "-"}</td>
                <td>
                  {pago.tipo === "CLASE" ? "Clase individual" : "MENSUAL"}
                </td>
                <td>
                  {pago.fechaPago
                    ? new Date(
                        typeof pago.fechaPago === "string"
                          ? pago.fechaPago
                          : pago.fechaPago.toISOString(),
                      ).toLocaleDateString()
                    : "Sin fecha"}
                </td>
                <td>
                  <span className={`badge ${normalizarEstado(pago.estado) === "PAGADO" ? "bg-success" : "bg-warning text-dark"}`}>
                    {normalizarEstado(pago.estado) === "PAGADO" ? "Pagado" : "Pendiente"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-primary mr-2"
                    onClick={() => setPagoSeleccionado(pago)}
                  >
                    Ver
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(pago.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div
          className="modal show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Editar Pago #{pagoSeleccionado?.id}
                </h5>
                <button
                  type="button"
                  className="close"
                  onClick={() => { setShowModal(false); setPagoSeleccionado(null); }}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div
                className="modal-body"
                style={{ maxHeight: "80vh", overflowY: "auto" }}
              >
                <div className="form-group">
                  <label>ID Pago</label>
                  <input
                    type="text"
                    className="form-control"
                    value={pagoEdit.id}
                    disabled
                  />
                </div>
                <div className="form-group">
                  <label>Alumno</label>
                  <input
                    type="text"
                    className="form-control"
                    value={pagoEdit.alumno?.nombre ?? ""}
                    disabled
                  />
                </div>
                <div className="form-group">
                  <label>Clase</label>
                  <input
                    type="text"
                    className="form-control"
                    value={pagoEdit.clase ? pagoEdit.clase.nombre : ""}
                    disabled
                  />
                </div>
                <div className="form-group">
                  <label>Tipo</label>
                  <select
                    className="form-control"
                    value={pagoEdit.tipo}
                    onChange={(e) => {
                      const newValue = e.target.value;
                      console.log("Tipo changed:", pagoEdit.tipo, "->", newValue);
                      setPagoEdit({ ...pagoEdit, tipo: newValue });
                    }}
                  >
                    <option value="CLASE">Por Clase</option>
                    <option value="MENSUAL">Mensual</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Fecha Pago</label>
                  <input
                    type="date"
                    className="form-control"
                    value={pagoEdit.fechaPago ? pagoEdit.fechaPago.toString().slice(0, 10) : ""}
                    onChange={(e) => {
                      const newValue = e.target.value;
                      console.log("Fecha changed:", pagoEdit.fechaPago, "->", newValue);
                      setPagoEdit({ ...pagoEdit, fechaPago: newValue });
                    }}
                  />
                </div>
                <div className="form-group">
                  <label>Estado</label>
                  <select
                    className="form-control"
                    value={pagoEdit.estado}
                    onChange={(e) => {
                      setPagoEdit({ ...pagoEdit, estado: e.target.value });
                    }}
                  >
                    <option value="PAGADO">Pagado</option>
                    <option value="PENDIENTE">Pendiente</option>
                  </select>
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => { setShowModal(false); setPagoSeleccionado(null); }}
                  >
                    Cancelar
                  </button>
                  <button className="btn btn-primary" onClick={handleSave}>
                    Guardar Cambios
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
