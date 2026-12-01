import { ListadoActividades } from "./Actividades";

const PageListadoActividades = () => {
  let listado_actividades = ListadoActividades ();
    return (
    <div className="card">
      <div class="card-header">
        <h3 class="card-title">Listado actividades</h3>
        <div className="card-tools">
          <a class="btn btn-sm btn-info float-right" href='/crearactividades' > crear actividades</a>
          <button className="btn btn-tool btn-sm">
            <i className="fas fa-download" />
          </button>
          <button className="btn btn-tool btn-sm">
            <i className="fas fa-bars" />
          </button>
        </div>
        
      </div>
      <div className="card-body table-responsive p-0">
        <div className="card-body table-responsive p-0">{listado_actividades}

        </div>
      </div>
    </div>
  );
};

export default PageListadoActividades;
