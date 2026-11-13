// these r notes form the demo u did for adding event listeners to every button on screen

function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card">
        <h2 class="card-header">${item.name}</h2>
        <img src="${item.img}" alt="" />
        <p>filler filler filler</p>
      </div> `,
  );
}

const buttons = [...document.querySelectorAll("button")];
console.log(buttons);
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    console.log(event.target.closest(".card").getAttribute("data-item"));
    // targets the card the button clicked is attached to and gets the data-item attribute
  }),
);

// DO NOT PUT CSS OR JS IN THE HTML FILE OR DIE
