// DO NOT PUT CSS OR JS IN THE HTML FILE OR DIE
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

/* 
dumb way to filter whats on screen:
  you could delete all cards on the screen and run a different version of the inject function that only pastes

smart way to filter:
  add another piece of data to the card named <type-category>, whos value is equal to the type listed in the menu

function filterByCat(category) {
  document.querySelectorAll(".cards").forEach((card) => {
    let cardCat = card.getAttribute("data-category"); check the data-category variable on the html card
    if (category === cardCat) {
    card.style.display = "flex"
    } else {
      card.style.display = "none"
      }
    })
}
*/

let items = ["apple", "banana", "sengun"];
items.splice(1, 1); // this can be used to remove items from the cart as long as you know the index of the item.
// first variable is index / position in cart, second is how many you want to remove from that point moving forward. if the second value was 2, both banana and sengun would be removed.
console.log(items);

function showCart() {
  document.querySelector(".pop").style.display = "flex";
  let cartDisplay = document.querySelector(".pop-cart");
  cartDisplay.innerHTML = ""; // change this to .textContent when fixed
  console.log("viewing cart"); // add an if statement that checks if the value is total or an item, maybe the if statement enlarges the total or makes it come last
  Object.entries(cart).forEach((item) => {
    if ((item[0] = "total")) {
      cartDisplay.insertAdjacentHTML(
        "beforeend",
        `
      <li>Total: ${item[1]} Emeralds)</li>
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
