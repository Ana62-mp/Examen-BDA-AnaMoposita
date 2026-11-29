import { useState, type SyntheticEvent } from 'react'
import { crearProducto } from '../services/productoService'
import { categorias } from '../types/Producto'
import './ProductoForm.css'

interface Props {
  onExito: (mensaje: string) => void
  onError: (mensaje: string) => void
}

function ProductoForm({ onExito, onError }: Props) {
  const [nombre, setNombre] = useState("")
  const [categoria, setCategoria] = useState("")
  const [precio, setPrecio] = useState("")
  const [stock, setStock] = useState("")
  const [errorForm, setErrorForm] = useState("")
  const [guardando, setGuardando] = useState(false)

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault()
    if (guardando) return

    const precioNum = Number(precio)
    const stockNum = Number(stock)

    if (nombre.trim() === '') {
      setErrorForm('El nombre no puede estar vacío.')
      return
    }
    if (categoria.trim() === '') {
      setErrorForm('Debes seleccionar una categoría.')
      return
    }
    if (precio.trim() === '' || isNaN(precioNum) || precioNum < 0) {
      setErrorForm('El precio debe ser un número mayor o igual a cero.')
      return
    }
    if (stock.trim() === '' || isNaN(stockNum) || stockNum < 0) {
      setErrorForm('El stock debe ser un número mayor o igual a cero.')
      return
    }

    setErrorForm('')
    setGuardando(true)
    try {
      await crearProducto({
        nombre: nombre.trim(),
        categoria: categoria.trim(),
        precio: precioNum,
        stock: stockNum,
      })
      setNombre('')
      setCategoria('')
      setPrecio('')
      setStock('')
      onExito('Producto guardado correctamente.')
    } catch (error) {
      console.error('Ocurrió un error al guardar el producto: ', error)
      onError('No se pudo guardar el producto. Inténtalo de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <section className="form-card">
      <h2>Nuevo producto</h2>
      <form onSubmit={handleSubmit} className="form">
        <label className="form__campo">
          Nombre
          <input
            type="text"
            onChange={(e) => setNombre(e.target.value)}
            value={nombre}
            placeholder="Ej. Laptop HP"
          />
        </label>
        <label className="form__campo">
          Categoría
          <select onChange={(e) => setCategoria(e.target.value)} value={categoria}>
            <option value="">Selecciona una categoría</option>
            {categorias.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="form__campo">
          Precio (USD $)
          <input
            type="number"
            step="0.01"
            onChange={(e) => setPrecio(e.target.value)}
            value={precio}
            placeholder="0.00"
          />
        </label>
        <label className="form__campo">
          Stock
          <input
            type="number"
            step="1"
            onChange={(e) => setStock(e.target.value)}
            value={stock}
            placeholder="0"
          />
        </label>

        {errorForm && <p className="form__error" role="alert">{errorForm}</p>}

        <div className="form__botones">
          <button type="submit" className="btn btn--principal" disabled={guardando}>
            {guardando ? 'Guardando…' : 'Guardar producto'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default ProductoForm
