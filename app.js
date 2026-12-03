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
    price: 7,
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
    name: "Grass Block",
    category: "block",
    price: 1,
  },
  {
    name: "Stone",
    category: "block",
    price: 1,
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
let count = 0;
let bulk = 1;

/* function filterByCategory(menu, category) {
  menu.forEach((item) => {
    if (item.category.includes(category)) {
      console.log(item.name);
    }
  });
} */

function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="${item.name}" data-category="${item.category}">
      <h2>${item.name}</h2>
      <img class="card-image" src="Images/${item.name}.png" alt="${item.name}">
      <p>${item.price} Emerald(s)</p>
      <p>Stock: 16/29</p>
      <button class="card-btn" href="#shop#">Add to Cart!</button>
    </div>`,
  );
}

while (count < menu.length * 2) {
  inject(menu[getRandomInt(menu.length)]);
  count++;
}

function addToCart(item) {
  // this function assumes that it will only be used when buttons are pressed on the website, not when its initialized in the file
  if (cart[item]) {
    cart[item].qty++;
    cart.total += cart[item].price;
    console.log("item in cart, added 1");
    console.log(cart);
  } else {
    found = menu.find((element) => (element.name = item));
    cart[item] = { qty: 1, price: found.price }; // the price isnt correct, its a problem with the found variable
    cart.total += cart[item].price; // fix later
    console.log("item added to cart");
    console.log(cart);
  }
}

function filterByCat(category) {
  document.querySelectorAll(".cards").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if ((category = cardCat)) {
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
  let cartDisplay = document.querySelector(".pop-cart");
  cartDisplay.textContent = "";
  console.log("viewing cart"); // maybe the if statement enlarges the total or makes it come last
  Object.entries(cart).forEach((item) => {
    if ((item[0] = "total")) {
      // for some reason now every object name is total and the price is an object
      cartDisplay.insertAdjacentHTML(
        "beforeend",
        `
      <li>Total: ${item[1]} Emeralds</li>
      `,
      );
    } else {
      cartDisplay.insertAdjacentHTML(
        "beforeend",
        `
      <li>${item[0]} x${item[1].qty} (${item[1].price} Emeralds)</li>
      `,
      );
    }
  });
}

function hideCart() {
  console.log("exiting cart");
  document.querySelector(".pop").style.display = "none";
}

const buttons = [...document.querySelectorAll(".card-btn")];
const bulkButtons = [...document.querySelectorAll(".card-bulk-btn")];
const filterButtons = [...document.querySelectorAll(".menu-filters-btn")];

buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    addToCart(event.target.closest(".card").getAttribute("data-item"));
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

/* 
filterButtons.forEach((button) =>
  button.addEventListener("click", function (event) {
    filterByCat(`${button.id}`)
  }),
); 
*/
