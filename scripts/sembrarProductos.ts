import { initializeApp } from "firebase/app";
import { addDoc, collection, getDocs, getFirestore, limit, query } from "firebase/firestore";

const app = initializeApp({
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
});

const db = getFirestore(app);

const productos = [
  { nombre: "Laptop HP", categoria: "Tecnología", precio: 850, stock: 10, proveedor: { nombre: "Distribuidora ABC", ciudad: "Quito" } },
  { nombre: "Mouse inalámbrico", categoria: "Tecnología", precio: 15.5, stock: 40 },
  { nombre: "Teclado mecánico", categoria: "Tecnología", precio: 59.9, stock: 3, proveedor: { nombre: "Tecno Andes", ciudad: "Cuenca" } },
  { nombre: "Monitor 24 pulgadas", categoria: "Tecnología", precio: 180, stock: 0 },
  { nombre: "Cable HDMI", categoria: "Tecnología", precio: 8, stock: 0 },
  { nombre: "Audífonos Bluetooth", categoria: "Tecnología", precio: 35, stock: 22 },
  { nombre: "Lámpara de mesa", categoria: "Hogar", precio: 18, stock: 12 },
  { nombre: "Juego de sábanas", categoria: "Hogar", precio: 32.5, stock: 0 },
  { nombre: "Silla de oficina", categoria: "Oficina", precio: 95, stock: 7 },
  { nombre: "Resma de papel", categoria: "Oficina", precio: 4.75, stock: 100 },
  { nombre: "Camiseta de algodón", categoria: "Ropa", precio: 12, stock: 25 },
  { nombre: "Chaqueta impermeable", categoria: "Ropa", precio: 48, stock: 5 },
  { nombre: "Café molido 500 g", categoria: "Alimentos", precio: 6.2, stock: 60 },
  { nombre: "Caja de galletas", categoria: "Alimentos", precio: 2.4, stock: 0 },
];

const existentes = await getDocs(query(collection(db, "productos"), limit(1)));
if (!existentes.empty) {
  console.log("La colección productos ya tiene documentos. No se agregó nada.");
  process.exit(0);
}

for (const producto of productos) {
  const docRef = await addDoc(collection(db, "productos"), producto);
  console.log(`Agregado: ${producto.nombre} (${docRef.id})`);
}
console.log(`Listo: ${productos.length} productos registrados.`);
process.exit(0);
