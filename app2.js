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
    console.log(event.target.closest(".card").getAttribute("data-item")); // when hovering over result in console, tells you which button was pressed. .closest finds the nearest card, and will return the data-item portion of said card
  }),
);

// DO NOT PUT CSS OR JS IN THE HTML FILE. its more clean, more organized, and failing to do this will result in a 0.
