import { useEffect, useState } from 'react'
import ProductoForm from './components/ProductoForm'
import { IconCaja } from './components/Iconos'
import ProductoLista from './components/ProductoLista'
import { eliminarProducto, escucharProductos } from './services/productoService'
import type { ProductoConId } from './types/Producto'
import './App.css'

type Mensaje = { tipo: 'exito' | 'error'; texto: string }

function App() {
  const [productos, setProductos] = useState<ProductoConId[]>([])
  const [cargando, setCargando] = useState(true)
  const [errorLista, setErrorLista] = useState('')
  const [productoEditar, setProductoEditar] = useState<ProductoConId | null>(null)
  const [mensaje, setMensaje] = useState<Mensaje | null>(null)

  const [filtroActivo, setFiltroActivo] = useState(false)

  useEffect(() => {
    const cancelarSuscripcion = escucharProductos(
      filtroActivo,
      (lista) => {
        setProductos(lista)
        setErrorLista('')
        setCargando(false)
      },
      () => {
        setErrorLista(
          filtroActivo
            ? 'No se pudo aplicar el filtro. Si Firestore pide un índice compuesto, créalo desde el enlace que aparece en la consola del navegador.'
            : 'No se pudieron cargar los productos.'
        )
        setCargando(false)
      }
    )

    return () => cancelarSuscripcion()
  }, [filtroActivo])

  const alternarFiltro = () => {
    setCargando(true)
    setErrorLista('')
    setFiltroActivo((valor) => !valor)
  }

  const handleExito = (texto: string) => {
    setMensaje({ tipo: 'exito', texto })
    setProductoEditar(null)
  }

  const handleError = (texto: string) => {
    setMensaje({ tipo: 'error', texto })
  }

  const handleEliminar = async (producto: ProductoConId) => {
    if (!window.confirm(`¿Eliminar el producto "${producto.nombre}"?`)) return
    try {
      await eliminarProducto(producto.id)
      if (productoEditar?.id === producto.id) setProductoEditar(null)
      setMensaje({ tipo: 'exito', texto: 'Producto eliminado correctamente.' })
    } catch (error) {
      console.error('Error al eliminar el producto: ', error)
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el producto.' })
    }
  }

  return (
    <>
      <header className="barra">
        <div className="barra__contenido">
          <span className="barra__logo"><IconCaja size={36} /></span>
          <h1>MiniStock</h1>
          <p>Sistema de inventario con Cloud Firestore</p>
        </div>
      </header>

      <div className="app">
        {mensaje && (
          <p className={`app__mensaje app__mensaje--${mensaje.tipo}`} role="status">
            {mensaje.texto}
          </p>
        )}

        <div className="app__contenido">
          <ProductoForm
            key={productoEditar?.id ?? 'nuevo'}
            productoEditar={productoEditar}
            onExito={handleExito}
            onError={handleError}
            onCancelar={() => setProductoEditar(null)}
          />

          <ProductoLista
            productos={productos}
            cargando={cargando}
            error={errorLista}
            idEditando={productoEditar?.id ?? null}
            filtroActivo={filtroActivo}
            onAlternarFiltro={alternarFiltro}
            onEditar={(producto) => {
              setMensaje(null)
              setProductoEditar(producto)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            onEliminar={handleEliminar}
          />
        </div>
      </div>
    </>
  )
}

export default App
