import React from 'react';


const Profesores = () => {
  return (
    <div className="card">
      <div className="card-header border-0">
        <h1 className="card-title">Profesores</h1>
        <div className="card-tools">
          <a class="btn btn-sm btn-info float-right" href='/crearcategorias' > Profesores</a>
          <button className="btn btn-tool btn-sm">
            <i className="fas fa-download" />
          </button>
          <button className="btn btn-tool btn-sm">
            <i className="fas fa-bars" />
          </button>
        </div>
      </div>
      <div className="card-body table-responsive p-0">
      </div>
    </div>
  )
}

export default Profesores