const cardsRestaurants = document.querySelector(".cards-restaurants");

const breakfast = [
  {
    img: "img/w1_monday_breakfast.png",
    calories: "370",
    protein: "24",
    fat: "18",
    carbo: "28.5",
  },
  {
    img: "img/w1_tuesday_breakfast.png",
    calories: "400",
    protein: "22",
    fat: "22",
    carbo: "30",
  },
  {
    img: "img/w1_wednesday_breakfast.png",
    calories: "370",
    protein: "35",
    fat: "13",
    carbo: "30",
  },
  {
    img: "img/w1_thursday_breakfast.png",
    calories: "370",
    protein: "30",
    fat: "15",
    carbo: "36",
  },
  {
    img: "img/w1_friday_breakfast.png",
    calories: "380",
    protein: "24",
    fat: "27.5",
    carbo: "5",
  },
  {
    img: "img/w1_saturday_breakfast.png",
    calories: "400",
    protein: "31",
    fat: "13",
    carbo: "40",
  },
  {
    img: "img/w1_sunday_breakfast.png",
    calories: "300",
    protein: "21",
    fat: "12",
    carbo: "23",
  },
];
const lunch = [
  {
    img: "img/w1_monday_lunch.png",
    calories: "370",
    protein: "40",
    fat: "13",
    carbo: "23",
  },
  {
    img: "img/w1_tuesday_lunch.png",
    calories: "370",
    protein: "40",
    fat: "13",
    carbo: "23",
  },
  {
    img: "img/w1_wednesday_lunch.png",
    calories: "400",
    protein: "34",
    fat: "17",
    carbo: "31",
  },
  {
    img: "img/w1_thursday_lunch.png",
    calories: "400",
    protein: "34",
    fat: "17",
    carbo: "31",
  },
  {
    img: "img/w1_friday_lunch.png",
    calories: "420",
    protein: "28",
    fat: "22",
    carbo: "36",
  },
  {
    img: "img/w1_saturday_lunch.png",
    calories: "420",
    protein: "28",
    fat: "22",
    carbo: "36",
  },
  {
    img: "img/w1_sunday_lunch.png",
    calories: "400",
    protein: "30",
    fat: "25",
    carbo: "27.5",
  },
];
const snack = [
  {
    img: "img/w1_monday_snack.png",
    calories: "100",
    protein: "2.5",
    fat: "5",
    carbo: "14",
  },
  {
    img: "img/w1_tuesday_snack.png",
    calories: "70",
    protein: "1",
    fat: "0.4",
    carbo: "16",
  },
  {
    img: "img/w1_wednesday_snack.png",
    calories: "100",
    protein: "2.3",
    fat: "10",
    carbo: "2",
  },
  {
    img: "img/w1_thursday_snack.png",
    calories: "100",
    protein: "9.8",
    fat: "3.7",
    carbo: "8.9",
  },
  {
    img: "img/w1_friday_snack.png",
    calories: "100",
    protein: "10.5",
    fat: "3.8",
    carbo: "4",
  },
  {
    img: "img/w1_saturday_snack.png",
    calories: "100",
    protein: "12",
    fat: "3",
    carbo: "6.3",
  },
  {
    img: "img/w1_sunday_snack.png",
    calories: "200",
    protein: "3.2",
    fat: "10",
    carbo: "29",
  },
];
const dinner = [
  {
    img: "img/w1_monday_dinner.png",
    calories: "360",
    protein: "36",
    fat: "21",
    carbo: "6.5",
  },
  {
    img: "img/w1_tuesday_dinner.png",
    calories: "360",
    protein: "36",
    fat: "21",
    carbo: "6.5",
  },
  {
    img: "img/w1_wednesday_dinner.png",
    calories: "350",
    protein: "34",
    fat: "22",
    carbo: "10",
  },
  {
    img: "img/w1_thursday_dinner.png",
    calories: "350",
    protein: "34",
    fat: "22",
    carbo: "10",
  },
  {
    img: "img/w1_friday_dinner.png",
    calories: "300",
    protein: "21.5",
    fat: "12",
    carbo: "20",
  },
  {
    img: "img/w1_saturday_dinner.png",
    calories: "300",
    protein: "21.5",
    fat: "12",
    carbo: "20",
  },
  {
    img: "img/w1_sunday_dinner.png",
    calories: "300",
    protein: "34",
    fat: "15",
    carbo: "9",
  },
];
const week1 = [breakfast, lunch, snack, dinner];
const weekday = [
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
  "Воскресенье",
];

function createTitle(day, data) {
  const { calories, protein, fat, carbo } = data;

  const heading = document.createElement("div");
  heading.className = "section-heading";
  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = day;

  const dayInfoTitle = document.createElement("h2");
  dayInfoTitle.className = "section-title";
  dayInfoTitle.textContent =
    "КБЖУ: " + calories + " / " + protein + " / " + fat + " / " + carbo;

  heading.insertAdjacentElement("beforeend", title);
  heading.insertAdjacentElement("beforeend", dayInfoTitle);
  cardsRestaurants.insertAdjacentElement("beforeend", heading);
}

function createCards(week) {
  const { img, calories, protein, fat, carbo } = week;

  const card = document.createElement("a");
  card.className = "card card-restaurant";

  card.insertAdjacentHTML(
    "beforeend",
    `
      <img src="${img}" alt="image" class="card-image"/>
      <div class="card-text">
        <div class="card-heading">
          <h3 class="card-title">КБЖУ</h3>
          <div class="price">${calories} / ${protein} / ${fat} /  ${carbo}</div>
        </div>
      </div>
      `
  );

  cardsRestaurants.insertAdjacentElement("beforeend", card);
}

function dayCalories(j) {
  var calories = 0,
    protein = 0,
    fat = 0,
    carbo = 0;

  for (let i = 0; i < week1.length; i++) {
    calories = calories + Number(week1[i][j].calories);
    protein = protein + Number(week1[i][j].protein);
    fat = fat + Number(week1[i][j].fat);
    carbo = carbo + Number(week1[i][j].carbo);
  }

  const data = {
    calories: calories,
    protein: protein,
    fat: fat,
    carbo: carbo,
  };
  return data;
}

let data;
for (let j = 0; j < week1[0].length; j++) {
  data = dayCalories(j);

  createTitle(weekday[j], data);
  for (let i = 0; i < week1.length; i++) {
    createCards(week1[i][j], week1.length);
  }
}

const card = document.querySelectorAll(".card-image");

card.forEach((card) => {
  card.addEventListener("click", function () {
    this.classList.toggle("selected");
  });
});

/*
for (let j = 0; j < week1[0].length; j++) {
  for (let i = 0; i < week1.length; i++) {
    createCards(week1[i][j], week1.length);
  }
}
*/
