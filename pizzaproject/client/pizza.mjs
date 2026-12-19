const API_URL = "http://localhost:8000/api/pizzas/";

function getPizzaIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

function showError(text) {
    const message = document.getElementById("message");
    message.textContent = text;
    message.classList.remove("d-none");
}

async function loadPizza() {
    const id = getPizzaIdFromUrl();

    if (!id) {
        showError("Aucun identifiant de pizza dans l'URL.");
        return;
    }

    const response = await fetch(`${API_URL}${encodeURIComponent(id)}/`);

    if (response.status === 404) {
        showError("Cette pizza n'existe pas.");
        return;
    }
    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const pizza = await response.json();

    document.getElementById("pizza-name").textContent = pizza.name;

    const img = document.getElementById("pizza-image");
    img.src = pizza.image_url;
    img.alt = pizza.name;

    const list = document.getElementById("pizza-ingredients");
    pizza.ingredients.forEach(ingredient => {
        const li = document.createElement("li");
        li.textContent = ingredient;
        list.append(li);
    });

    document.getElementById("pizza-details").classList.remove("d-none");
}

loadPizza().catch(error => {
    console.error("Impossible de charger la pizza :", error);
    showError("Impossible de charger la pizza.");
});