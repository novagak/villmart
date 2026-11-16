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
let cart = {
  items: [],
  total: 0,
};
let count = 0;

function filterByCategory(menu, type) {
  menu.forEach((item) => {
    if (item.type.includes(type)) {
      console.log(item.name);
    }
  });
}

function addToCart(item) {
  if (cart.items[item.name]) {
    // if there is an item within the cart.items array with this name
    cart[item.name].qty++;
    console.log("item in cart, added 1");
    cart.total += item.price;
  } else {
    cart.items[item.name] = item; // creates a key value pair. cart[item.name] is the key, and the value is the object inputted when running the function
    // the .name part causes the key to be titled "undefined". deleting it results in the key being the same as item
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
    addToCart(event.target.closest(".card").getAttribute("data-item"));
    console.log(cart.items);
    // problem: when first adding an item to a cart, the item doesn't have a "name" property, it's left as undefined
    // total is set to NaN.
    // when trying to add another object to the list it errors because it tries adding to the qty value, which isnt established when an item is added for the first time
    // event.target.closest(".card").getAttribute("data-item")
  }),
);

// console.log(Object.entries(menu[0])[0][1]);

// discount code: h3ro0fth3v1llage (30% discount)

// for cart: items should be in an array instead of an array of objects

// make 1 html card ur happy with, then comment it out
// select the container
// forEach on items to inject more cards onto screen
// add event listeners to the buttons
// return data of card to add to a list

// move the add to cart function into the forEach loop
