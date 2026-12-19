const API_URL = "http://localhost:8000/api/pizzas/";

async function loadPizzas() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const pizzas = await response.json();
    const container = document.getElementById("pizza-cards");

    pizzas.forEach(pizza => {
        const col = document.createElement("div");
        col.className = "col-md-4";

        const card = document.createElement("div");
        card.className = "card h-100";

        const img = document.createElement("img");
        img.className = "card-img-top";
        img.src = pizza.image_url;
        img.alt = pizza.name;

        const body = document.createElement("div");
        body.className = "card-body";

        const title = document.createElement("h5");
        title.className = "card-title";
        title.textContent = pizza.name;

        const link = document.createElement("a");
        link.className = "btn btn-primary";
        link.href = `pizza.html?id=${pizza.id}`;
        link.textContent = "View Details →";

        body.append(title, link);
        card.append(img, body);
        col.append(card);
        container.append(col);
    });
}

loadPizzas().catch(error => {
    console.error("Impossible de charger les pizzas :", error);
    document.getElementById("pizza-cards").textContent =
        "Erreur lors du chargement des pizzas.";
});