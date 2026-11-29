import { addDoc, collection, deleteDoc, deleteField, doc, documentId, getDocs, limit, onSnapshot, orderBy, query, startAfter, updateDoc, where } from 'firebase/firestore';
import type { QueryDocumentSnapshot, Unsubscribe } from 'firebase/firestore';
import db from '../firebase';
import type { Producto, ProductoConId } from '../types/Producto';

export const PRODUCTOS_POR_PAGINA = 5;

export type PaginaProductos = {
  productos: ProductoConId[];
  ultimoDocumento: QueryDocumentSnapshot | null;
  hayMas: boolean;
};

export const crearProducto = async (producto: Producto) => {
  const docRef = await addDoc(collection(db, "productos"), producto);
  return docRef;
}

export const escucharProductos = (
  soloTecnologiaConStock: boolean,
  cursorInicio: QueryDocumentSnapshot | null,
  onCambio: (pagina: PaginaProductos) => void,
  onError: (error: Error) => void
): Unsubscribe => {
  const productosRef = collection(db, "productos");
  const restricciones = soloTecnologiaConStock
    ? [
        where("categoria", "==", "Tecnología"),
        where("stock", ">", 0),
        orderBy("stock", "asc"),
      ]
    : [orderBy("nombre", "asc"), orderBy(documentId(), "asc")];

  const consultaPagina = cursorInicio
    ? query(productosRef, ...restricciones, startAfter(cursorInicio), limit(PRODUCTOS_POR_PAGINA))
    : query(productosRef, ...restricciones, limit(PRODUCTOS_POR_PAGINA));

  let activo = true;

  const cancelarListener = onSnapshot(
    consultaPagina,
    async (snapshot) => {
      const productos = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data()
      })) as ProductoConId[];

      const ultimoDocumento = snapshot.docs.length > 0 ? snapshot.docs[snapshot.docs.length - 1] : null;

      let hayMas = false;
      if (ultimoDocumento) {
        try {
          const siguiente = await getDocs(
            query(productosRef, ...restricciones, startAfter(ultimoDocumento), limit(1))
          );
          hayMas = !siguiente.empty;
        } catch (error) {
          console.error("Error al comprobar si hay más productos: ", error);
        }
      }

      if (activo) onCambio({ productos, ultimoDocumento, hayMas });
    },
    (error) => {
      console.error("Error en el listener de productos: ", error);
      onError(error);
    }
  );

  return () => {
    activo = false;
    cancelarListener();
  };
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
