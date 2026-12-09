export interface Resena {
  rating: number;
  comment: string;
  reviewerName: string;
}

export interface Producto {
  id: number;
  title: string;
  description: string;
  brand?: string;
  price: number;
  discountPercentage: number;
  rating: number;
  thumbnail: string;
  images: string[];
  reviews: Resena[];
}

export interface Foto {
  id: string;
  imagen: string;
  titulo: string;
  marca: string;
  descripcion: string;
}

export type Idioma = "es" | "en";
export type Tema = "azul" | "claro" | "oscuro";
export type Tamano = "pequeno" | "mediano" | "normal" | "grande" | "muyGrande";
export type Rango = "todos" | "menos" | "medio" | "mas";

export interface Mensaje {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
  mensaje: string;
}

export interface Opinion {
  id: number;
  nombre: string;
  comentario: string;
  calificacion: number;
  producto: string;
}

export interface Personaje {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

export interface RespuestaPersonajes {
  results: Personaje[];
}
