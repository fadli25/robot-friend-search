const robots = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    image: "images/1.png",
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",
    image: "images/2.png",
  },
  {
    id: 3,
    name: "Clementine Bauch",
    username: "Samantha",
    email: "Nathan@yesenia.net",
    image: "images/3.png",
  },
  {
    id: 4,
    name: "Patricia Lebsack",
    username: "Karianne",
    email: "Julianne.OConner@kory.org",
    image: "images/4.png",
  },
  {
    id: 5,
    name: "Chelsey Dietrich",
    username: "Kamren",
    email: "Lucio_Hettinger@annie.ca",
    image: "images/5.png",
  },
  //   {
  //     id: 6,
  //     name: "Mrs. Dennis Schulist",
  //     username: "Leopoldo_Corkery",
  //     email: "Karley_Dach@jasper.info",
  //     image: "images/6.png",
  //   },
  //   {
  //     id: 7,
  //     name: "Kurtis Weissnat",
  //     username: "Elwyn.Skiles",
  //     email: "Telly.Hoeger@billy.biz",
  //     image: "images/7.png",
  //   },
  //   {
  //     id: 8,
  //     name: "Nicholas Runolfsdottir V",
  //     username: "Maxime_Nienow",
  //     email: "Sherwood@rosamond.me",
  //     image: "images/8.png",
  //   },
  //   {
  //     id: 9,
  //     name: "Glenna Reichert",
  //     username: "Delphine",
  //     email: "Chaim_McDermott@dana.io",
  //     image: "images/9.png",
  //   },
  //   {
  //     id: 10,
  //     name: "Clementina DuBuque",
  //     username: "Moriah.Stanton",
  //     email: "Rey.Padberg@karina.biz",
  //     image: "images/10.png",
  //   },
];

const container = document.getElementById("robot-container");
const searchBox = document.getElementById("search-box");

function displayRobots(arr) {
  container.innerHTML = "";
  arr.forEach((robot) => {
    const card = document.createElement("div");
    card.classList.add("robot-card");
    card.innerHTML = `
      <img src="${robot.image}" alt="${robot.name}">
      <h2>${robot.name}</h2>
      <p>${robot.email}</p>
    `;
    container.appendChild(card);
  });
}

displayRobots(robots);

searchBox.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filtered = robots.filter((robot) =>
    robot.name.toLowerCase().includes(searchTerm)
  );
  displayRobots(filtered);
});
