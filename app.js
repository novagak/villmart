let menu = [
  {
    name: "Bread",
    category: "food",
    price: 1,
  },
  {
    name: "Pumpkin Pie",
    category: "food",
    price: 1,
  },
  {
    name: "Cooked Cod",
    category: "food",
    price: 1,
  },
  {
    name: "Cake",
    category: "food",
    price: 4
  },
  {
    name: "Steak",
    category: "food",
    price: 2
  },
  {
    name: "Apple",
    category: "food",
    price: 1
  },
  {
    name: "Diamond Sword",
    category: "weapon",
    price: 8,
  },
  {
    name: "Bow",
    category: "weapon",
    price: 4,
  },
  {
    name: "Crossbow",
    category: "weapon",
    price: 6,
  },
  {
    name: "Mace",
    category: "weapon",
    price: 25
  },
  {
    name: "Trident",
    category: "weapon",
    price: 20
  },
  {
    name: "Iron Throwing Disc",
    category: "weapon",
    price: 10
  },
  {
    name: "Iron Pickaxe",
    category: "tool",
    price: 5,
  },
  {
    name: "Flint and Steel",
    category: "tool",
    price: 3,
  },
  {
    name: "Diamond Axe",
    category: ["tool", "weapon"],
    price: 6,
  },
  {
    name: "Netherite Hoe",
    category: "tool",
    price: 20
  },
  {
    name: "Shears",
    category: "tool",
    price: 4
  },
  {
    name: "Fishing Rod",
    category: "tool",
    price: 5
  },
  {
    name: "Leather Boots",
    category: "armor",
    price: 2,
  },
  {
    name: "Chainmail Chestplate",
    category: "armor",
    price: 4,
  },
  {
    name: "Diamond Helmet",
    category: "armor",
    price: 6,
  },
  {
    name: "Netherite Chestplate",
    category: "armor",
    price: 50
  },
  {
    name: "Iron Leggings",
    category: "armor",
    price: 3
  },
  {
    name: "Shield",
    category: "armor",
    price: 4
  },
  {
    name: "Mending",
    category: "enchantment",
    price: 10,
  },
  {
    name: "Sharpness II",
    category: "enchantment",
    price: 8,
  },
  {
    name: "Power IV",
    category: "enchantment",
    price: 6,
  },
  {
    name: "Fire Aspect I",
    category: "enchantment",
    price: 9,
  },
  {
    name: "Thorns I",
    category: "enchantment",
    price: 7,
  },
  {
    name: "Unbreaking III",
    category: "enchantment",
    price: 12,
  },
  {
    name: "Lapis Lazuli",
    category: "ore",
    price: 3,
  },
  {
    name: "Redstone Dust",
    category: "ore",
    price: 2,
  },
  {
    name: "Iron Ingot",
    category: "ore",
    price: 2,
  },
  {
    name: "Coal",
    category: "ore",
    price: 1,
  },
  {
    name: "why",
    category: "ore",
    price: 1,
  },
  {
    name: "Diamond",
    category: "ore",
    price: 3,
  },
  {
    name: "Paper",
    category: "resource",
    price: 1,
  },
  {
    name: "Gunpowder",
    category: "resource",
    price: 1,
  },
  {
    name: "Spider Eye",
    category: "resource",
    price: 1,
  },
  {
    name: "Bone",
    category: "resource",
    price: 1,
  },
  {
    name: "Leather",
    category: "resource",
    price: 1,
  },
  {
    name: "Wither Skeleton Skull",
    category: "resource",
    price: 10,
  },
  {
    name: "Carrot",
    category: ["crop", "food"],
    price: 1,
  },
  {
    name: "Potato",
    category: ["crop", "food"],
    price: 1,
  },
  {
    name: "Melon Seeds",
    category: "crop",
    price: 1,
  },
  {
    name: "Sugar Cane",
    category: "crop",
    price: 1,
  },
  {
    name: "Beetroot Seeds",
    category: "crop",
    price: 1,
  },
  {
    name: "Sweet Berries",
    category: "crop",
    price: 1,
  },
  {
    name: "Grass Block",
    category: "block",
    price: 1,
  },
  {
    name: "Oak Log",
    category: "block",
    price: 2,
  },
  {
    name: "Stone",
    category: "block",
    price: 1,
  },
  {
    name: "Obsidian",
    category: "block",
    price: 5,
  },
  {
    name: "Bedrock",
    category: "block",
    price: 100,
  },
  {
    name: "Barrier",
    category: "block",
    price: 1000,
  },
];
let cart = {
  total: 0,
};
let bulk = 1;
const splashText = document.querySelector(".hero-text-splash")

function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="${item.name}" data-category="${item.category}">
      <h2>${item.name}</h2>
      <img class="card-image" src="Images/${item.name}.png" alt="${item.name}">
      <p>${item.price} Emeralds</p>
      <p>Stock: 16/29</p>
      <button class="card-btn" href="#shop#">Add to Cart!</button>
    </div>`,
  );
}

menu.forEach((item) => {
  inject(item);
})

function addToCart(item) {
  // this function assumes that it will only be used when buttons are pressed on the website, not when its initialized in the file
  if (cart[item]) {
    cart[item].qty += bulk;
    cart.total += cart[item].price * bulk;
    console.log(cart);
  } else {
    found = menu.find((element) => (element.name === item));
    cart[item] = { qty: bulk, price: found.price }; // the price isnt correct, its a problem with the found variable
    cart.total += cart[item].price * bulk; // fix later
    console.log(cart);
  }
  if (document.querySelector(".pop").style.display === "flex") {
    showCart();
  }
}

function removeAllFromCart() {
  console.log("deleted");
}

function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if ((cardCat.includes(category))) {
      card.style.display = "flex";
    } else if (category === "everything"){
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function showCart() {
  document.querySelector(".pop").style.display = "flex";
  let cartDisplay = document.querySelector(".pop-content");
  cartDisplay.textContent = "";
  Object.entries(cart).forEach((item) => {
    if ((item[0] === "total")) {
      // for some reason now every object name is total and the price is an object
      cartDisplay.insertAdjacentHTML(
        "beforeend",
        `
      <h2 class="pop-content-total">Total: ${item[1]} Emeralds</h2>
      `,
      );
    } else {
      cartDisplay.insertAdjacentHTML(
        "beforeend",
        `
        <div class="pop-card">
          <div class="pop-card-overview">
            <h2 class="pop-card-item">${item[0]}</h2>
            <img class="pop-card-image" src="Images/${item[0]}.png">          
          </div>
          <div class="pop-card-stats">
            <p>${item[1].price} Emeralds Each</p>
            <p>Quantity: ${item[1].qty}</p>
            <p>Total: ${item[1].price * item[1].qty} Emeralds</p>
          </div>
          <div class="pop-card-button">
            <button class="remove-one-btn">Remove One</button>
            <button class="remove-all-btn">Remove All</button>
          </div>
        </div>
        `,
      );
    }
  });
}

function hideCart() {
  document.querySelector(".pop").style.display = "none";
}

const buttons = [...document.querySelectorAll(".card-btn")];
const bulkButtons = [...document.querySelectorAll(".card-bulk-btn")];
const filterButtons = [...document.querySelectorAll(".menu-filters-btn")];
const cartDisplay = document.querySelector(".pop-content")
const bulkDisplay = document.querySelector(".menu-bulk-display");

bulkDisplay.textContent = bulk;

buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    addToCart(event.target.closest(".card").getAttribute("data-item"));
    button.textContent = `Added ${bulk} to Cart!`
  }),
);

buttons.forEach((button) =>
  button.addEventListener("mouseenter", function (event) {
    button.textContent = "Add to Cart?"
  }),
);

buttons.forEach((button) =>
  button.addEventListener("mouseleave", function (event) {
    button.textContent = "Add to Cart!"
  }),
);

bulkButtons.forEach((button) =>
  button.addEventListener("click", function (event) {
    if (button.textContent === "+") {
      bulk++;
    } else {
      bulk--;
    }
    if (bulk < 1) {
      bulk = 1;
    }
    console.log(bulk);
  }),
);

filterButtons.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log(`now showing you ${button.id}`);
    filterByCat(`${button.id}`);
  }),
);


document.getElementById("cart").addEventListener("click", function (event) {
  showCart();
});

document.getElementById("cancel").addEventListener("click", function (event) {
  hideCart();
});

document.getElementById("minus").addEventListener("click", function (event) {
  bulk--;
  if (bulk < 1) {
    bulk = 1;
  }
  bulkDisplay.textContent = bulk;
});

document.getElementById("plus").addEventListener("click", function (event) {
  bulk++;
  bulkDisplay.textContent = bulk;
});

/*
what to do:
implement item stock
discount codes...
make the cart fit inside the window, or make it so that you can scroll
*/