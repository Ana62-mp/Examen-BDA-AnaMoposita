import { useState } from 'react'
import ProductoForm from './components/ProductoForm'
import './App.css'

type Mensaje = { tipo: 'exito' | 'error'; texto: string }

function App() {
  const [mensaje, setMensaje] = useState<Mensaje | null>(null)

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
        onExito={(texto) => setMensaje({ tipo: 'exito', texto })}
        onError={(texto) => setMensaje({ tipo: 'error', texto })}
      />
    </div>
  )
}

export default App
