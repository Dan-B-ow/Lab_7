// 1 завд
const inputNumberOne = document.querySelector("#inputNumberOne");
const inputNumberTwo = document.querySelector("#inputNumberTwo");
const inputNumberThree = document.querySelector("#inputNumberThree");
const buttonSumNumber = document.querySelector("#buttonSumNumber");
const resultSumNumber = document.querySelector("#resultSumNumber");

const calcSum = (a, b, c) => Number(a) + Number(b) + Number(c);

buttonSumNumber.addEventListener("click", () => {
  const a = inputNumberOne.value;
  const b = inputNumberTwo.value;
  const c = inputNumberThree.value;

  const sum = calcSum(a, b, c);
  resultSumNumber.innerHTML = "Результат: " + sum;
});


// 2 завд.
const containerCircle = document.querySelector(".containerCircle");

const btnCircle = document.querySelector("#btnCircle");
const btnSquare = document.querySelector("#btnSquare");
const btnTriangle = document.querySelector("#btnTriangle");
const btnStar = document.querySelector("#btnStar");

function addShape(type){
  const element = document.createElement("div");
  element.classList.add("shape", type);
  containerCircle.appendChild(element);
}

btnCircle.addEventListener("click", () => addShape("circle"));
btnSquare.addEventListener("click", () => addShape("square"));
btnTriangle.addEventListener("click", () => addShape("triangle"));
btnStar.addEventListener("click", () => addShape("star"));



// 3-rd task (ToDo List)

const inputItem = document.querySelector("#inputItem");
const buttonCreateItem = document.querySelector("#buttonCreateItem");
const list = document.querySelector("ul");

let taskNumber = 1;

function addTodoItem() {
  const text = inputItem.value.trim();

  const li = document.createElement("li");
  li.className = "styleList";

  if (text === "") {
    li.textContent = "Завдання №" + taskNumber;
  } else {
    li.textContent = "Завдання №" + taskNumber + ": " + text;
  }

  list.appendChild(li);
  taskNumber += 1;

  inputItem.value = "";
}

buttonCreateItem.addEventListener("click", addTodoItem);

