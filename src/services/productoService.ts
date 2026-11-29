import { addDoc, collection, deleteDoc, deleteField, doc, onSnapshot, orderBy, query, updateDoc, where } from 'firebase/firestore';
import type { Unsubscribe } from 'firebase/firestore';
import db from '../firebase';
import type { Producto, ProductoConId } from '../types/Producto';

export const crearProducto = async (producto: Producto) => {
  const docRef = await addDoc(collection(db, "productos"), producto);
  return docRef;
}

export const escucharProductos = (
  soloTecnologiaConStock: boolean,
  onCambio: (productos: ProductoConId[]) => void,
  onError: (error: Error) => void
): Unsubscribe => {
  const productosRef = collection(db, "productos");
  const consulta = soloTecnologiaConStock
    ? query(
        productosRef,
        where("categoria", "==", "Tecnología"),
        where("stock", ">", 0),
        orderBy("stock", "asc")
      )
    : query(productosRef, orderBy("nombre", "asc"));

  return onSnapshot(
    consulta,
    (snapshot) => {
      const productos = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data()
      })) as ProductoConId[];
      onCambio(productos);
    },
    (error) => {
      console.error("Error en el listener de productos: ", error);
      onError(error);
    }
  );
}

export const actualizarProducto = async (id: string, producto: Producto) => {
  const docRef = doc(db, "productos", id);
  await updateDoc(docRef, {
    nombre: producto.nombre,
    categoria: producto.categoria,
    precio: producto.precio,
    stock: producto.stock,
    proveedor: producto.proveedor ?? deleteField(),
  });
}

export const eliminarProducto = async (id: string) => {
  const docRef = doc(db, "productos", id);
  await deleteDoc(docRef);
}
