let menu = [
  {
    name: "Bread",
    type: "food",
    price: 1,
  },
  {
    name: "Pumpkin Pie",
    type: "food",
    price: 1,
  },
  {
    name: "Cooked Cod",
    type: "food",
    price: 1,
  },
  {
    name: "Diamond Sword",
    type: "weapon",
    price: 8,
  },
  {
    name: "Bow",
    type: "weapon",
    price: 4,
  },
  {
    name: "Crossbow",
    type: "weapon",
    price: 6,
  },
  {
    name: "Iron Pickaxe",
    type: "tool",
    price: 5,
  },
  {
    name: "Flint and Steel",
    type: "tool",
    price: 3,
  },
  {
    name: "Diamond Axe",
    type: ["tool", "weapon"],
    price: 6,
  },
  {
    name: "Leather Boots",
    type: "armor",
    price: 2,
  },
  {
    name: "Chainmail Chestplate",
    type: "armor",
    price: 4,
  },
  {
    name: "Diamond Helmet",
    type: "armor",
    price: 6,
  },
  {
    name: "Mending",
    type: "enchantment",
    price: 10,
  },
  {
    name: "Sharpness II",
    type: "enchantment",
    price: 8,
  },
  {
    name: "Power IV",
    type: "enchantment",
    price: 7,
  },
  {
    name: "Lapis Lazuli",
    type: "ore",
    price: 3,
  },
  {
    name: "Redstone Dust",
    type: "ore",
    price: 2,
  },
  {
    name: "Iron Ingot",
    type: "ore",
    price: 2,
  },
  {
    name: "Paper",
    type: "resource",
    price: 1,
  },
  {
    name: "Gunpowder",
    type: "resource",
    price: 1,
  },
  {
    name: "Spider Eye",
    type: "resource",
    price: 1,
  },
  {
    name: "Carrot",
    type: ["crop", "food"],
    price: 1,
  },
  {
    name: "Potato",
    type: ["crop", "food"],
    price: 1,
  },
  {
    name: "Melon Seeds",
    type: "crop",
    price: 1,
  },
  {
    name: "Grass Block",
    type: "block",
    price: 1,
  },
  {
    name: "Stone",
    type: "block",
    price: 1,
  },
  {
    name: "Barrier",
    type: "block",
    price: 1000,
  },
];
let cart = {
  total: 0,
};
let count = 0;
let bulk = 1;

function filterByCategory(menu, type) {
  menu.forEach((item) => {
    if (item.type.includes(type)) {
      console.log(item.name);
    }
  });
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

function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="${item.name}">
      <h2>${item.name}</h2>
      <img class="card-image" src="Images/${item.name}.png" alt="${item.name}">
      <p>${item.price} Emerald(s)</p>
      <div class="card-bulk">
        <button class="card-bulk-btn">-</button>
        <p>${bulk}</p>
        <button class="card-bulk-btn">+</button>
      </div>
      <button class="card-btn" href="#shop#">Add to Cart!</button>
    </div>`,
  );
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function showCart() {
  document.querySelector(".pop").style.display = "flex";
  let cartDisplay = document.querySelector(".pop-cart");
  cartDisplay.innerHTML = "";
  if (item = "total") {
    console.log("hi");
  }
  Object.keys(cart).forEach((item) =>
    cartDisplay.insertAdjacentHTML(
      "beforeend",
      `
    <li>${item} x${item.qty}</li>
    `,
    ),
  );
}

function hideCart() {
  document.querySelector(".pop").style.display = "none";
}

while (count < menu.length) {
  inject(menu[getRandomInt(menu.length)]);
  count++;
}

const buttons = [...document.querySelectorAll(".card-btn")];
const bulkButtons = [...document.querySelectorAll(".card-bulk-btn")];

buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    addToCart(event.target.closest(".card").getAttribute("data-item")); // returns a string, not an object.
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

document.getElementById("cart").addEventListener("click", function (event) {
  showCart();
});

document.getElementById("cancel").addEventListener("click", function (event) {
  hideCart();
});
// discount code: h3ro0fth3v1llage (30% discount)

// how to do randomized splash text
// how to assign a unique bulk variable to each card
// how to update the
