import type { ProductoConId } from '../types/Producto'
import './ProductoLista.css'

interface Props {
  productos: ProductoConId[]
  cargando: boolean
  error: string
  idEditando: string | null
  filtroActivo: boolean
  onAlternarFiltro: () => void
  onEditar: (producto: ProductoConId) => void
  onEliminar: (producto: ProductoConId) => void
}

function ProductoLista({ productos, cargando, error, idEditando, filtroActivo, onAlternarFiltro, onEditar, onEliminar }: Props) {
  return (
    <section className="lista-card" aria-labelledby="lista-titulo">
      <header className="lista-card__encabezado">
        <h2 id="lista-titulo">Productos</h2>
        {!cargando && !error && (
          <span className="lista-card__contador">
            {productos.length} {productos.length === 1 ? 'producto' : 'productos'}
          </span>
        )}
      </header>

      <div className="lista-card__filtro">
        <button
          type="button"
          className={filtroActivo ? 'btn btn--principal' : 'btn btn--secundario'}
          aria-pressed={filtroActivo}
          onClick={onAlternarFiltro}
          disabled={cargando}
        >
          {filtroActivo ? 'Quitar filtro' : 'Tecnología con stock disponible'}
        </button>
        {filtroActivo && (
          <span className="lista-card__filtro-info">
            Mostrando solo Tecnología con stock mayor a 0, ordenado por stock ascendente.
          </span>
        )}
      </div>

      {cargando && <p className="lista-card__mensaje" role="status">Cargando productos…</p>}

      {error && <p className="lista-card__mensaje lista-card__mensaje--error" role="alert">{error}</p>}

      {!cargando && !error && productos.length === 0 && (
        <p className="lista-card__mensaje">
          {filtroActivo
            ? 'No hay productos de Tecnología con stock disponible.'
            : 'Aún no hay productos registrados.'}
        </p>
      )}

      {!cargando && !error && productos.length > 0 && (
        <div className="lista-card__tabla-contenedor">
          <table className="lista-card__tabla">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Proveedor</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id} className={producto.id === idEditando ? 'fila--editando' : ''}>
                  <td data-etiqueta="Nombre">{producto.nombre}</td>
                  <td data-etiqueta="Categoría">{producto.categoria}</td>
                  <td data-etiqueta="Precio">${producto.precio.toFixed(2)}</td>
                  <td data-etiqueta="Stock">{producto.stock}</td>
                  <td data-etiqueta="Proveedor">
                    {producto.proveedor
                      ? `${producto.proveedor.nombre} (${producto.proveedor.ciudad})`
                      : '—'}
                  </td>
                  <td data-etiqueta="Acciones">
                    <div className="lista-card__acciones">
                      <button type="button" className="btn btn--secundario btn--chico" onClick={() => onEditar(producto)}>
                        Editar
                      </button>
                      <button type="button" className="btn btn--peligro btn--chico" onClick={() => onEliminar(producto)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ProductoLista
