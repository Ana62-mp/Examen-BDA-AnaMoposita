import { useState, type SyntheticEvent } from 'react'
import { actualizarProducto, crearProducto } from '../services/productoService'
import { categorias, type ProductoConId } from '../types/Producto'
import { IconCaja, IconGuardar } from './Iconos'
import './ProductoForm.css'

interface Props {
  productoEditar: ProductoConId | null
  onExito: (mensaje: string) => void
  onError: (mensaje: string) => void
  onCancelar: () => void
}

function ProductoForm({ productoEditar, onExito, onError, onCancelar }: Props) {
  const [nombre, setNombre] = useState(productoEditar?.nombre ?? "")
  const [categoria, setCategoria] = useState(productoEditar?.categoria ?? "")
  const [precio, setPrecio] = useState(productoEditar ? String(productoEditar.precio) : "")
  const [stock, setStock] = useState(productoEditar ? String(productoEditar.stock) : "")
  const [proveedorNombre, setProveedorNombre] = useState(productoEditar?.proveedor?.nombre ?? "")
  const [proveedorCiudad, setProveedorCiudad] = useState(productoEditar?.proveedor?.ciudad ?? "")
  const [errorForm, setErrorForm] = useState("")
  const [guardando, setGuardando] = useState(false)

  const limpiar = () => {
    setNombre('')
    setCategoria('')
    setPrecio('')
    setStock('')
    setProveedorNombre('')
    setProveedorCiudad('')
  }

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

    const nombreProveedor = proveedorNombre.trim()
    const ciudadProveedor = proveedorCiudad.trim()
    if ((nombreProveedor === '') !== (ciudadProveedor === '')) {
      setErrorForm('Para registrar el proveedor completa su nombre y su ciudad.')
      return
    }

    const producto = {
      nombre: nombre.trim(),
      categoria: categoria.trim(),
      precio: precioNum,
      stock: stockNum,
      ...(nombreProveedor !== '' && {
        proveedor: { nombre: nombreProveedor, ciudad: ciudadProveedor },
      }),
    }

    setErrorForm('')
    setGuardando(true)
    try {
      if (productoEditar) {
        await actualizarProducto(productoEditar.id, producto)
        onExito('Producto actualizado correctamente.')
      } else {
        await crearProducto(producto)
        limpiar()
        onExito('Producto guardado correctamente.')
      }
    } catch (error) {
      console.error('Ocurrió un error al guardar el producto: ', error)
      onError('No se pudo guardar el producto. Inténtalo de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <section className={productoEditar ? 'form-card form-card--edicion' : 'form-card'}>
      <div className="form-card__titulo">
        <IconCaja size={26} />
        <h2>{productoEditar ? 'Editar producto' : 'Registrar producto'}</h2>
      </div>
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
        <label className="form__campo form__campo--mitad">
          Precio (USD $)
          <input
            type="number"
            step="0.01"
            onChange={(e) => setPrecio(e.target.value)}
            value={precio}
            placeholder="0.00"
          />
        </label>
        <label className="form__campo form__campo--mitad">
          Stock
          <input
            type="number"
            step="1"
            onChange={(e) => setStock(e.target.value)}
            value={stock}
            placeholder="0"
          />
        </label>

        <label className="form__campo">
          Proveedor (opcional)
          <input
            type="text"
            onChange={(e) => setProveedorNombre(e.target.value)}
            value={proveedorNombre}
            placeholder="Ej. Distribuidora ABC"
          />
        </label>
        <label className="form__campo">
          Ciudad del proveedor
          <input
            type="text"
            onChange={(e) => setProveedorCiudad(e.target.value)}
            value={proveedorCiudad}
            placeholder="Ej. Quito"
          />
        </label>

        {errorForm && <p className="form__error" role="alert">{errorForm}</p>}

        <div className="form__botones">
          <button type="submit" className="btn btn--principal" disabled={guardando}>
            <IconGuardar />
            {guardando ? 'Guardando…' : productoEditar ? 'Actualizar producto' : 'Guardar producto'}
          </button>
          {productoEditar && (
            <button type="button" className="btn btn--secundario" onClick={onCancelar} disabled={guardando}>
              Cancelar edición
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default ProductoForm
