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

function filterByCategory(menu, type) {
  menu.forEach((item) => {
    if (item.type.includes(type)) {
      console.log(item.name);
    }
  });
}

function addToCart(item) { // this function assumes that the input will always be the name of the card attached to the button you clicked
  if (cart[item.name]) {
    cart[item.name].qty++;
    console.log("item in cart, added 1")
    cart.total += cart[item.name].price;
  } else {
    // use cart.find to check if item is in the name section of the object
    // if it is, set the entire object equal to a variable
    // work from there

    // look up how .find works, (element) is a param and .find applies that arrow function to every item in the list
  }
}

/* function addToCart(item) {
  if (cart[item.name]) {
    // cart[item.name].qty++;
    console.log("item in cart, added 1");
    cart.total += item.price;
  } else {
    cart[item.name] = item; // need to create a property here
    // the .name part causes the key to be titled "undefined". deleting it results in the key being the same as item
    console.log("item added to cart");
    cart.total += item.price;
  }
} */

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
    addToCart(event.target.closest(".card").getAttribute("data-item")); // returns a string, not an object.
    console.log(cart);
    // event.target.closest(".card").getAttribute("data-item")
  }),
);

// console.log(Object.entries(menu[0])[0][1]);

// discount code: h3ro0fth3v1llage (30% discount)

/*
cart: {
  card: {awdasdawd} addToCart checks if the cart.card property exists, if not it will add the property
  soda: {awdasdawd}
}
*/

// the item being added to the cart should be a property of the cart object itself (as above). the value of the key-value pair should also be an object, containing the
