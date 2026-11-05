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
    name: "Cooked Fish",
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
    name: "Redstone",
    type: "ore",
    price: "2",
  },
  {
    name: "Iron",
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
    name: "Watermelon Seeds",
    type: "crop",
    price: "1",
  },
  {
    name: "White Terracotta",
    type: "block",
    price: "1",
  },
  {
    name: "Stone",
    type: "block",
    price: "1",
  },
  {
    name: "White Terracotta",
    type: "block",
    price: "1",
  },
];

let cart = { total: 0 };

function filterByCategory(menu, type) {
  menu.forEach((item) => {
    if (item.type.includes(type)) {
      console.log(item.name);
    }
  });
}

// filterByCategory(menu, "food");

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

addToCart({ name: "White Terracotta", price: 1, qty: 1 });
addToCart({ name: "White Terracotta", price: 1, qty: 1 });
addToCart({ name: "Barrier Block", price: 1000, qty: 1 });
addToCart({ name: "Bedroque", price: 750, qty: 1 });

console.log(cart);

// one discount code: h3ro0fth3v1llage (30% discount)

// for cart: items should be in an array instead of an array of objects

/*
addToCart({name; "Shoes", price: 80, qty: 1})
console.log(cart);
*/

// this is faster than an array of objects becasue you can directly index an object as opposed to having to loop through the array

// make 1 html card ur happy with, then comment it out
// select the container
// forEach on items to inject to screen
// selecting add cart buttons
