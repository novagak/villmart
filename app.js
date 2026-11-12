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
    price: "1",
  },
];
let cart = { total: 0 };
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
    // tells js to inject element to the container part of the html file
    "beforeend", //  controls position of injected element
    `<div class="card" data-item="${item.name}">
      <h2>${item.name}</h2>
      <img class="card-image" src="Images/${item.name}.png" alt="${item.name}">
      <p>${item.price} Emerald(s)</p>
      <a class="card-btn" href="#shop#">Add to Cart</a>
    </div>
    `,
  );
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

const buttons = [...document.querySelectorAll("a.card-btn")];
console.log(buttons);

while (count < menu.length) {
  inject(menu[getRandomInt(menu.length)]);
  count++;
}

// one discount code: h3ro0fth3v1llage (30% discount)

// for cart: items should be in an array instead of an array of objects

/*
addToCart({name; "Shoes", price: 80, qty: 1})
console.log(cart);
*/

// this is faster than an array of objects becasue you can directly index an object as opposed to having to loop through the array

// make 1 html card ur happy with, then comment it out
// select the container
// forEach on items to inject more cards onto screen
// add event listeners to the buttons
// return data of card to add to a list

// use the 2 files to understand how to:
// add eventlisteners to every button (make sure to use classes)
// check which specific button was clicked
// how to return a specific property of the card
// how to use the returned property to add an item to cart
