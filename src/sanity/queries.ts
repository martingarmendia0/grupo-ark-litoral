import type { SanityImageSource } from "@sanity/image-url";
import { client } from "./client";

export type SanityProyecto = {
  _id: string;
  nombre: string;
  ubicacion: string;
  anio: number;
  imagenes?: SanityImageSource[];
};

export async function getProyectosDestacados(): Promise<SanityProyecto[]> {
  if (!client) return [];
  return client.fetch(
    `*[_type == "proyecto" && destacado == true] | order(anio desc){
      _id, nombre, ubicacion, anio, imagenes
    }`
  );
}

export type SanitySiteSettings = {
  logo?: SanityImageSource;
  comunicacionVisual?: SanityImageSource[];
};

export async function getSiteSettings(): Promise<SanitySiteSettings | null> {
  if (!client) return null;
  return client.fetch(
    `*[_type == "siteSettings"][0]{ logo, comunicacionVisual }`
  );
}
