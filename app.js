let menu = [
  {
    name: "Bread",
    type: "food",
    price: "1",
  },
  {
    name: "Pumpkin Pie",
    type: "food",
    price: "1",
  },
  {
    name: "Cooked Cod",
    type: "food",
    price: "1",
  },
  {
    name: "Diamond Sword",
    type: "weapon",
    price: "8",
  },
  {
    name: "Bow",
    type: "weapon",
    price: "4",
  },
  {
    name: "Crossbow",
    type: "weapon",
    price: "6",
  },
  {
    name: "Iron Pickaxe",
    type: "tool",
    price: "5",
  },
  {
    name: "Flint and Steel",
    type: "tool",
    price: "3",
  },
  {
    name: "Diamond Axe",
    type: ["tool", "weapon"],
    price: "6",
  },
  {
    name: "Leather Boots",
    type: "armor",
    price: "2",
  },
  {
    name: "Chainmail Chestplate",
    type: "armor",
    price: "4",
  },
  {
    name: "Diamond Helmet",
    type: "armor",
    price: "6",
  },
  {
    name: "Mending",
    type: "enchantment",
    price: "10",
  },
  {
    name: "Sharpness II",
    type: "enchantment",
    price: "8",
  },
  {
    name: "Power IV",
    type: "enchantment",
    price: "7",
  },
  {
    name: "Lapis Lazuli",
    type: "ore",
    price: "3",
  },
  {
    name: "Redstone Dust",
    type: "ore",
    price: "2",
  },
  {
    name: "Iron Ingot",
    type: "ore",
    price: "2",
  },
  {
    name: "Paper",
    type: "resource",
    price: "1",
  },
  {
    name: "Gunpowder",
    type: "resource",
    price: "1",
  },
  {
    name: "Spider Eye",
    type: "resource",
    price: "1",
  },
  {
    name: "Carrot",
    type: ["crop", "food"],
    price: "1",
  },
  {
    name: "Potato",
    type: ["crop", "food"],
    price: "1",
  },
  {
    name: "Melon Seeds",
    type: "crop",
    price: "1",
  },
  {
    name: "Grass Block",
    type: "block",
    price: "1",
  },
  {
    name: "Stone",
    type: "block",
    price: "1",
  },
  {
    name: "Barrier",
    type: "block",
    price: "1000",
  },
];
let cart = [{ total: 0 }];
let count = 0;

function filterByCategory(menu, type) {
  menu.forEach((item) => {
    if (item.type.includes(type)) {
      console.log(item.name);
    }
  });
}

function addToCart(item) {
  if (cart[item.name]) {
    // if there is an item within the cart array with this name
    cart[item.name].qty++;
    console.log("item in cart, added 1");
    cart.total += item.price;
  } else {
    cart[item.name] = item; // creates a key value pair. cart[item.name] is the key, and the value is the object inputted when running the function
    console.log("item added to cart");
    cart.total += item.price;
  }
  return "error";
}

function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="${item.name}">
      <h2>${item.name}</h2>
      <img class="card-image" src="Images/${item.name}.png" alt="${item.name}">
      <p>${item.price} Emerald(s)</p>
      <button class="card-btn" href="#shop#">Add to Cart</button>
    </div>`,
  );
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

while (count < menu.length) {
  inject(menu[getRandomInt(menu.length)]);
  count++;
}

const buttons = [...document.querySelectorAll(".card-btn")];

buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    cart.push(addToCart(event.target.closest(".card").getAttribute("data-item")));
    console.log(cart);
    // find the item in the menu with the same name value as the card clicked
    // add it to the array
  }),
);

console.log(Object.entries(menu[0])[0][1]);

// discount code: h3ro0fth3v1llage (30% discount)

// for cart: items should be in an array instead of an array of objects

// make 1 html card ur happy with, then comment it out
// select the container
// forEach on items to inject more cards onto screen
// add event listeners to the buttons
// return data of card to add to a list

// move the add to cart function into the forEach loop