// Enums de género y país como string enums para render directo
export enum GeneroPelicula {
    Accion = "Acción",
    Comedia = "Comedia",
    Drama = "Drama",
    CienciaFiccion = "Ciencia ficción",
    Romance = "Romance",
    Terror = "Terror",
    Animacion = "Animación",
    Aventura = "Aventura",
    Documental = "Documental",
    Fantasia = "Fantasía",
    Musical = "Musical",
    Suspenso = "Suspenso",
    Historico = "Histórico",
    Guerra = "Guerra",
    Western = "Western",
    Biografia = "Biografía",
    Crimen = "Crimen",
    Familia = "Familiar",
    Misterio = "Misterio",
    Deportes = "Deportes"
}

export enum PaisPelicula {
    Argentina = "Argentina",
    Chile = "Chile",
    Colombia = "Colombia",
    España = "España",
    EstadosUnidos = "Estados Unidos",
    Mexico = "México",
    Peru = "Perú",
    Venezuela = "Venezuela",
    Francia = "Francia",
    Alemania = "Alemania",
    Italia = "Italia",
    Japon = "Japón",
    ReinoUnido = "Reino Unido",
    Australia = "Australia",
    Canada = "Canadá",
    Brasil = "Brasil"
}

function crearLista(titulo: string, items: string[]): HTMLElement {
  const section = document.createElement("section");
  const h2 = document.createElement("h2");
  h2.textContent = titulo;
  const ul = document.createElement("ul");
  for (const item of items) {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  }
  section.appendChild(h2);
  section.appendChild(ul);
  return section;
}

function ordenar(items: string[], modo: "az" | "za"): string[] {
  const sorted = [...items].sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));
  return modo === "za" ? sorted.reverse() : sorted;
}

function filtrar(items: string[], texto: string): string[] {
  if (!texto) return items;
  const q = texto.toLowerCase();
  return items.filter((i) => i.toLowerCase().includes(q));
}

function renderMenuPorGenero() {
  const contenedor = document.getElementById("menu-generos");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  const generos: string[] = Object.values(GeneroPelicula).map(String).sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));
  const paises: string[] = Object.values(PaisPelicula).map(String).sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));

  for (const genero of generos) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = genero;
    details.appendChild(summary);

    const contenedorPaises = document.createElement("div");
    for (const pais of paises) {
      const paisDetails = document.createElement("details");
      const paisSummary = document.createElement("summary");
      paisSummary.textContent = pais;
      paisDetails.appendChild(paisSummary);
      // No añadimos contenido interno: el país es expandible aunque esté vacío
      contenedorPaises.appendChild(paisDetails);
    }
    details.appendChild(contenedorPaises);
    contenedor.appendChild(details);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenuPorGenero();
});
