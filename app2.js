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

// reminder to add classes to buttons, as this targets every button on the page despite different buttons doing different things
const buttons = [...document.querySelectorAll("button")];
console.log(buttons); // returns a node list if the spread operator [...] isnt on there. the spread operator makes the output an array
buttons.forEach(
  (
    button, // adds event listeners en masse to every button.
  ) =>
    button.addEventListener("click", function (event) {
      console.log(event.target.closest(".card").getAttribute("data-item")); // when hovering over result in console, tells you which button was pressed. .closest finds the nearest card, and will return the data-item portion of said card
    }),
);

// DO NOT PUT CSS OR JS IN THE HTML FILE. its more clean, more organized, and failing to do this will result in a 0.
