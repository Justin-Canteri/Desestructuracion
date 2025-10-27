document.addEventListener("DOMContentLoaded", function() {
  const btn = document.getElementById("btnBuscar");
  const contenedor = document.getElementById("contenedor");

  btn.addEventListener("click", async function() {
    const galax = document.getElementById("inputBuscar").value.trim();
    contenedor.innerHTML = ""; // limpia resultados anteriores

    if (!galax) {
      contenedor.innerHTML = "<p class='text-center text-danger'>Por favor, ingresa un término de búsqueda.</p>";
      return;
    }

    try {
      const respuesta = await fetch(`https://images-api.nasa.gov/search?q=${galax}`);
      const res = await respuesta.json();

      if (res.collection && res.collection.items && res.collection.items.length > 0) {
        res.collection.items.forEach(item => {
          const { title, description, date_created } = item.data[0];
          const imageUrl = item.links && item.links[0] ? item.links[0].href : "https://via.placeholder.com/400x300?text=Sin+Imagen";

          const card = document.createElement("div");
          card.classList.add("card", "m-2");
          card.style.width = "18rem";

          card.innerHTML = `
            <img src="${imageUrl}" class="card-img-top" alt="${title}">
            <div class="card-body">
              <h5 class="card-title">${title}</h5>
              <p class="card-text">${description ? description.substring(0, 200) + "..." : "Sin descripción disponible."}</p>
              <p class="card-text"><small class="text-muted">${new Date(date_created).toLocaleString()}</small></p>
            </div>
          `;

          contenedor.appendChild(card);
        });
      } else {
        contenedor.innerHTML = "<p class='text-center text-muted'>No se encontraron resultados.</p>";
      }
    } catch (error) {
      console.error("Error al cargar las imágenes:", error);
      contenedor.innerHTML = "<p class='text-center text-danger'>Ocurrió un error al obtener los datos.</p>";
    }
  });
});
