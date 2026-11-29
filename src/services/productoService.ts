import { addDoc, collection } from 'firebase/firestore';
import db from '../firebase';
import type { Producto } from '../types/Producto';

export const crearProducto = async (producto: Producto) => {
  const docRef = await addDoc(collection(db, "productos"), producto);
  return docRef;
}
