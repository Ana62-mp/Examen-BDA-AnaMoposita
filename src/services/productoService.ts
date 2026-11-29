import { addDoc, collection, deleteDoc, deleteField, doc, getDocs, orderBy, query, updateDoc, where } from 'firebase/firestore';
import db from '../firebase';
import type { Producto, ProductoConId } from '../types/Producto';

export const crearProducto = async (producto: Producto) => {
  const docRef = await addDoc(collection(db, "productos"), producto);
  return docRef;
}

export const obtenerProductos = async (): Promise<ProductoConId[]> => {
  const snapshot = await getDocs(collection(db, "productos"));
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  })) as ProductoConId[];
}

export const obtenerProductosTecnologiaConStock = async (): Promise<ProductoConId[]> => {
  const consulta = query(
    collection(db, "productos"),
    where("categoria", "==", "Tecnología"),
    where("stock", ">", 0),
    orderBy("stock", "asc")
  );
  const snapshot = await getDocs(consulta);
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  })) as ProductoConId[];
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
