const table = Number(document.body.dataset.table);

const multiplicationOrders = [
  [7, 2, 11, 5, 9, 1, 12, 4, 8, 3, 10, 6],
  [3, 10, 6, 1, 8, 12, 5, 2, 9, 7, 4, 11],
  [12, 5, 2, 8, 4, 11, 7, 1, 6, 9, 3, 10],
  [9, 4, 1, 7, 11, 3, 6, 12, 2, 10, 5, 8],
  [6, 11, 4, 9, 2, 7, 10, 5, 12, 1, 8, 3]
];

const divisionOrders = [
  [9, 2, 11, 5, 1, 8, 4, 12, 7, 3, 10, 6],
  [6, 11, 3, 9, 1, 7, 12, 4, 10, 2, 8, 5],
  [4, 10, 7, 1, 9, 5, 12, 2, 8, 3, 11, 6],
  [12, 5, 2, 8, 3, 10, 6, 1, 11, 7, 4, 9],
  [7, 1, 9, 4, 11, 6, 2, 10, 5, 12, 3, 8]
];

function makeProblems(order, operation) {
  const list = document.createElement("ol");
  list.className = "problems";

  order.forEach((factor) => {
    const problem = document.createElement("li");
    problem.className = "problem";
    problem.textContent = operation === "multiply"
      ? `${table} × ${factor} = ______`
      : `${table * factor} ÷ ${table} = ______`;
    list.append(problem);
  });

  return list;
}

function makeColumn(title, order, operation, pageNumber) {
  const section = document.createElement("section");
  section.className = "column";

  const heading = document.createElement("h2");
  heading.id = `${operation}-heading-${pageNumber}`;
  heading.textContent = title;
  section.setAttribute("aria-labelledby", heading.id);

  section.append(heading, makeProblems(order, operation));
  return section;
}

multiplicationOrders.forEach((multiplicationOrder, index) => {
  const page = document.createElement("main");
  page.className = "page";

  const title = document.createElement("h1");
  title.textContent = `${table} Times Tables and Division Tables`;

  const instructions = document.createElement("p");
  instructions.className = "instructions";
  instructions.textContent = "Solve each multiplication and division problem.";

  const grid = document.createElement("div");
  grid.className = "quiz-grid";
  grid.append(
    makeColumn("Multiplication", multiplicationOrder, "multiply", index + 1),
    makeColumn("Division", divisionOrders[index], "divide", index + 1)
  );

  page.append(title, instructions, grid);
  document.body.append(page);
});
