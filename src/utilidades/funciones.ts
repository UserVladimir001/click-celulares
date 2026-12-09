import type { Mensaje, Producto, Rango } from "../tipos/tipos";
import { contacto } from "../datos/tienda";


export const CAMBIO = 6.96;


export function formatoBs(usd: number): string {
  const bs = usd * CAMBIO;
  return "Bs " + bs.toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}


export function obtenerMarcas(productos: Producto[]): string[] {
  const marcas: string[] = [];
  for (const p of productos) {
    if (p.brand && !marcas.includes(p.brand)) {
      marcas.push(p.brand);
    }
  }
  return marcas.sort();
}


function enRango(usd: number, rango: Rango): boolean {
  const bs = usd * CAMBIO;
  if (rango === "menos") return bs < 1400;
  if (rango === "medio") return bs >= 1400 && bs <= 4200;
  if (rango === "mas") return bs > 4200;
  return true;
}


export function filtrar(productos: Producto[], texto: string, marca: string, rango: Rango): Producto[] {
  const buscado = texto.trim().toLowerCase();

  return productos.filter((p) => {
    const coincideTexto =
      buscado === "" ||
      p.title.toLowerCase().includes(buscado) ||
      (p.brand || "").toLowerCase().includes(buscado);

    const coincideMarca = marca === "todas" || p.brand === marca;

    return coincideTexto && coincideMarca && enRango(p.price, rango);
  });
}

// Enlace que abre WhatsApp con el mensaje escrito.
export function enlaceWhatsapp(m: Mensaje): string {
  const texto = "Hola, soy " + m.nombre + ". " + m.mensaje;
  return "https://wa.me/" + contacto.whatsapp + "?text=" + encodeURIComponent(texto);
}

// Enlace que abre Gmail con el mensaje escrito.
export function enlaceGmail(m: Mensaje): string {
  const texto = "Hola, soy " + m.nombre + ". " + m.mensaje;
  return "https://mail.google.com/mail/?view=cm&to=" + contacto.gmail + "&body=" + encodeURIComponent(texto);
}
