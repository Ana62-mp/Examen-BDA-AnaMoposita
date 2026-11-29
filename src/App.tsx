import { useEffect, useState } from 'react'
import ProductoForm from './components/ProductoForm'
import ProductoLista from './components/ProductoLista'
import { eliminarProducto, obtenerProductos } from './services/productoService'
import type { ProductoConId } from './types/Producto'
import './App.css'

type Mensaje = { tipo: 'exito' | 'error'; texto: string }

function App() {
  const [productos, setProductos] = useState<ProductoConId[]>([])
  const [cargando, setCargando] = useState(true)
  const [errorLista, setErrorLista] = useState('')
  const [productoEditar, setProductoEditar] = useState<ProductoConId | null>(null)
  const [mensaje, setMensaje] = useState<Mensaje | null>(null)

  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    obtenerProductos()
      .then((lista) => {
        setProductos(lista)
        setErrorLista('')
      })
      .catch((error) => {
        console.error('Error al cargar los productos: ', error)
        setErrorLista('No se pudieron cargar los productos.')
      })
      .finally(() => setCargando(false))
  }, [recarga])

  const cargarProductos = () => setRecarga((valor) => valor + 1)

  const handleExito = (texto: string) => {
    setMensaje({ tipo: 'exito', texto })
    setProductoEditar(null)
    cargarProductos()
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
      cargarProductos()
    } catch (error) {
      console.error('Error al eliminar el producto: ', error)
      setMensaje({ tipo: 'error', texto: 'No se pudo eliminar el producto.' })
    }
  }

  return (
    <div className="app">
      <header className="app__encabezado">
        <h1>MiniStock</h1>
        <p>Sistema de inventario con Cloud Firestore</p>
      </header>

      {mensaje && (
        <p className={`app__mensaje app__mensaje--${mensaje.tipo}`} role="status">
          {mensaje.texto}
        </p>
      )}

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
        onEditar={(producto) => {
          setMensaje(null)
          setProductoEditar(producto)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        onEliminar={handleEliminar}
      />
    </div>
  )
}

export default App
