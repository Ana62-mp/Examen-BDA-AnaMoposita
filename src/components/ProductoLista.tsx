import { PRODUCTOS_POR_PAGINA } from '../services/productoService'
import type { ProductoConId } from '../types/Producto'
import { IconCaja, IconCerrar, IconEditar, IconEliminar, IconFiltro, IconOrden } from './Iconos'
import './ProductoLista.css'

interface Props {
  productos: ProductoConId[]
  cargando: boolean
  error: string
  idEditando: string | null
  filtroActivo: boolean
  onAlternarFiltro: () => void
  pagina: number
  hayMas: boolean
  onSiguiente: () => void
  onAnterior: () => void
  onEditar: (producto: ProductoConId) => void
  onEliminar: (producto: ProductoConId) => void
}

const emojisCategoria: Record<string, string> = {
  'Tecnología': '💻',
  'Hogar': '🏠',
  'Oficina': '🗂️',
  'Ropa': '👕',
  'Alimentos': '🛒',
}

const claseStock = (stock: number) => {
  if (stock === 0) return 'stock stock--agotado'
  if (stock <= 5) return 'stock stock--bajo'
  return 'stock stock--ok'
}

function ProductoLista({ productos, cargando, error, idEditando, filtroActivo, onAlternarFiltro, pagina, hayMas, onSiguiente, onAnterior, onEditar, onEliminar }: Props) {
  return (
    <section className="lista-card" aria-labelledby="lista-titulo">
      <header className="lista-card__encabezado">
        <div className="lista-card__titulo">
          <IconCaja size={26} />
          <h2 id="lista-titulo">Listado de productos</h2>
        </div>
        <div className="lista-card__estado">
          {!cargando && !error && (
            <span className="lista-card__contador">
              {productos.length} {productos.length === 1 ? 'producto' : 'productos'}
            </span>
          )}
          <span className="tiempo-real">
            <span className="tiempo-real__punto" aria-hidden="true" />
            Actualización en tiempo real
          </span>
        </div>
      </header>

      <div className="lista-card__filtro">
        {filtroActivo ? (
          <>
            <button
              type="button"
              className="chip chip--filtro"
              aria-pressed="true"
              onClick={onAlternarFiltro}
              disabled={cargando}
            >
              <IconFiltro />
              Tecnología con stock &gt; 0
              <IconCerrar />
              <span className="visualmente-oculto">Quitar filtro</span>
            </button>
            <span className="chip chip--orden">
              <IconOrden />
              Ordenado por stock ascendente
            </span>
          </>
        ) : (
          <button
            type="button"
            className="chip chip--inactivo"
            aria-pressed="false"
            onClick={onAlternarFiltro}
            disabled={cargando}
          >
            <IconFiltro />
            Tecnología con stock disponible
          </button>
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
                  <td data-etiqueta="Nombre">
                    <span className="producto-nombre">
                      <span className="producto-icono" aria-hidden="true">
                        {emojisCategoria[producto.categoria] ?? '📦'}
                      </span>
                      {producto.nombre}
                    </span>
                  </td>
                  <td data-etiqueta="Categoría">
                    <span className="etiqueta-categoria">{producto.categoria}</span>
                  </td>
                  <td data-etiqueta="Precio">${producto.precio.toFixed(2)}</td>
                  <td data-etiqueta="Stock">
                    <span className={claseStock(producto.stock)}>{producto.stock}</span>
                  </td>
                  <td data-etiqueta="Proveedor">
                    {producto.proveedor
                      ? `${producto.proveedor.nombre} (${producto.proveedor.ciudad})`
                      : '—'}
                  </td>
                  <td data-etiqueta="Acciones">
                    <div className="lista-card__acciones">
                      <button type="button" className="btn-accion btn-accion--editar" onClick={() => onEditar(producto)}>
                        <IconEditar /> Editar
                      </button>
                      <button type="button" className="btn-accion btn-accion--eliminar" onClick={() => onEliminar(producto)}>
                        <IconEliminar /> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <nav className="lista-card__paginacion" aria-label="Paginación de productos">
        <button type="button" className="btn btn--secundario" onClick={onAnterior} disabled={pagina === 1 || cargando}>
          ← Anterior
        </button>
        <span className="lista-card__pagina">
          Página {pagina}
          {!cargando && !error && productos.length > 0 && (
            <small>
              Mostrando {(pagina - 1) * PRODUCTOS_POR_PAGINA + 1} al {(pagina - 1) * PRODUCTOS_POR_PAGINA + productos.length}
            </small>
          )}
        </span>
        <button type="button" className="btn btn--principal" onClick={onSiguiente} disabled={!hayMas || cargando}>
          Siguiente →
        </button>
      </nav>
    </section>
  )
}

export default ProductoLista
