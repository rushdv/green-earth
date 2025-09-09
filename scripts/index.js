const allPlants = () => {
    fetch("https://openapi.programming-hero.com/api/plants")
        .then(res => res.json())
        .then((json) => displayPlants(json.plants))
}

const displayPlants = (plants) => {
    const plantsContainer = document.getElementById("plants-container")
    plantsContainer.innerHTML = ""

    for (let plant of plants) {

        //console.log(plants)

        const card = document.createElement("div")
        card.innerHTML = `
            <div class="card bg-base-100 w-80 shadow-sm p-4">
                        <figure class="  h-[200px] mb-3">
                            <img src="${plant.image}" alt="${plant.name}" />
                            
                        </figure>
                <div class="space-y-2">
                            <h2 class="card-title">
                            ${plant.name}
                            </h2>
                            <p class="h-[120px]">${plant.description}</p>
                        <div class="flex justify-between">
                            <div class="badge font-semibold text-[#15803D] bg-[#DCFCE7] rounded-3xl">
                            ${plant.category}
                            </div>
                            <div class="font-semibold">
                                ৳${plant.price}
                            </div>
                        </div>
                    <div class="card-actions justify-end">
                        <button class="btn btn-primary w-full rounded-3xl bg-[#15803D]">Add to Cart</button>
                    </div>
                </div>
             </div>
        `

        // for modal
        card.querySelector(".card-title").addEventListener("click", () => openPlantModal(plant));

        // for cart
        card.querySelector("button").addEventListener("click", () => addToCart(plant));


        plantsContainer.append(card)
    }
}

allPlants()



// ============= modal ===============
function openPlantModal(plant) {
    const modalContent = document.getElementById("modal-content")
    modalContent.innerHTML = `
        <h2 class="text-2xl font-bold mb-3">${plant.name}</h2>
        <img src="${plant.image}" alt="${plant.name}" class="w-full h-64 object-cover rounded-lg mb-3">
        <p><strong>Category:</strong> ${plant.category}</p>
        <p><strong>Price:</strong> ৳${plant.price}</p>
        <p><strong>Description:</strong> ${plant.description}</p>
    `

    document.getElementById("plant-modal").classList.remove("hidden")
}
 
document.getElementById("close-modal").addEventListener("click", () => {
    document.getElementById("plant-modal").classList.add("hidden")
})
 
document.getElementById("plant-modal").addEventListener("click", (e) => {
    if (e.target.id === "plant-modal") {
        document.getElementById("plant-modal").classList.add("hidden")
    }
})
 




// ======================= cart ========================

let cart = [];
let totalPrice = 0;

const addToCart = (plant) => {

    alert(`${plant.name} added to your cart !`)

    const cartContainer = document.getElementById("cart-container");

   
    cart.push(plant);

    totalPrice += plant.price;

    // create cart 
    const item = document.createElement("div");
    item.classList.add("flex", "justify-between", "items-center", "bg-gray-100", "p-2", "mb-2", "rounded");

    item.innerHTML = `
        <div>
            <p class="font-bold">${plant.name}</p>
            <p class="text-sm text-gray-600">৳${plant.price}</p>
        </div>
        <button class="text-red-500 font-bold text-lg">❌</button>
    `;

    // remove button 
    item.querySelector("button").addEventListener("click", () => {
        cartContainer.removeChild(item);
        totalPrice -= plant.price;
        updateTotal();
    });

    cartContainer.appendChild(item);
    updateTotal();
};

const updateTotal = () => {
    document.getElementById("cart-total").innerText = `Total: ৳${totalPrice}`;
};










// ========================== categories =================================

const allCategory = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
        .then(res => res.json())
        .then(data => displayCategory(data.categories))
}

const displayCategory = (categories) => {
    const catContainer = document.getElementById("category-container")
    catContainer.innerHTML = ""

    categories.forEach(cat => {
        console.log(cat)

        const div = document.createElement("div")
        div.innerHTML = `

            <button onclick="selectCategory(this, ${cat.id})" class="w-full text-left px-4 py-2 hover:bg-[#15803d] hover:text-white">
                ${cat.category_name}
            </button>
        `

        catContainer.append(div)
    })
}

allCategory() 


function selectCategory(button, id) {
    document.querySelectorAll("#category-container button")
        .forEach(btn => btn.classList.remove("bg-[#15803d]", "text-white"))

    button.classList.add("bg-[#15803d]", "text-white")

    loadCategoryPlants(id)
}


// ============== spinner ================

const showSpinner = () => {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("plants-container").classList.add("hidden");
};

const hideSpinner = () => {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("plants-container").classList.remove("hidden");
};


const loadCategoryPlants = (id) => {
    console.log("loading category:", id)

    showSpinner();

    fetch(`https://openapi.programming-hero.com/api/category/${id}`)
        .then(res => res.json())
        .then(data => {
            console.log("category data:", data)
            displayPlants(data.plants)

            hideSpinner();
        })
        .catch(() => hideSpinner())
}


