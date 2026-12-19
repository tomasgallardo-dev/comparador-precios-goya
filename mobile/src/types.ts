export interface IUsuario {
  nombre: string;
  email: string;
}

export interface IProducto {
  _id: string;
  nombre: string;
  marca?: string;
  categoria: string;
  unidad: string;
}

export interface IPrecioComparacion {
  supermercado: { _id: string; nombre: string; zona: string };
  precio: number;
  fecha: string;
}

export interface IProductoDetalle {
  producto: IProducto;
  precios: IPrecioComparacion[];
}