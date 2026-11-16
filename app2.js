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
