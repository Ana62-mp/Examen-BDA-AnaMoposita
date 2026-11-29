export const categorias = ["Tecnología", "Hogar", "Oficina", "Ropa", "Alimentos"];

export type Producto = {
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  proveedor?: {
    nombre: string;
    ciudad: string;
  };
};

export type ProductoConId = Producto & { id: string };
