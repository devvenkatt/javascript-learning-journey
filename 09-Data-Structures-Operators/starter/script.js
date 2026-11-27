'use strict';

// Data needed for a later exercise
const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// const italianFoods = new Set([
//   'pasta',
//   'gnocchi',
//   'tomatoes',
//   'olive oil',
//   'garlic',
//   'basil',
// ]);

// const mexicanFoods = new Set([
//   'tortillas',
//   'beans',
//   'rice',
//   'tomatoes',
//   'avocado',
//   'garlic',
// ]);

// Data needed for first part of the section
// const restaurant = {
//   name: 'Classico Italiano',
//   location: 'Via Angelo Tavanti 23, Firenze, Italy',
//   categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
//   starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
//   mainMenu: ['Pizza', 'Pasta', 'Risotto'],

//   openingHours: {
//     thu: {
//       open: 12,
//       close: 22,
//     },
//     fri: {
//       open: 11,
//       close: 23,
//     },
//     sat: {
//       open: 0, // Open 24 hours
//       close: 24,
//     },
//   },
// };

// const books = ['The Psychology of Money', 'Atomic Habits', 'Ikigai'];

// let [firstBook, secondBook] = books;
// let [, , thirdBook] = books;

// console.log(firstBook, ',', secondBook, '&', thirdBook);

// const ratings = [
//   ['rating', 4.19],
//   ['ratingsCount', 144584],
// ];

// const [[, rating], [, ratingCount]] = ratings;
// console.log(`your rating is ${rating} & the count is ${ratingCount}`);

// const ratingStars = [63405, 1808];

// let [fiveStarRating, oneStarRatings, threeStarRating = 0] = ratingStars;

// console.log(`Three star rating count is: ${threeStarRating}`);

// const books = [
//   {
//     title: 'The power of MOney',
//     author: 'Smith',
//     ISBN: 123456789,
//   },
//   {
//     title: 'Ikigai',
//     author: 'John',
//     ISBN: 987654321,
//   },
// ];

// const { title, author, ISBN } = books[0];
// console.log(title, author, ISBN);

// const { keywords: tags } = books[0];

// const user = {
//   name: 'Jonas',

//   regular: function () {
//     console.log(this.name);
//   },

//   arrow: () => {
//     console.log(this?.name);
//   },
// };

// user.regular(); // Jonas
// user.arrow(); // Not necessarily Jonas

// const original = {
//   name: 'Jonas',
//   address: { city: 'Hyderabad' },
// };

// const copy = { ...original };

// copy.name = 'John';
// copy.address.city = 'Delhi';

// console.log(original.name); // Jonas
// console.log(original.address.city); // Delhi

// const books = [
//   { name: 'John', age: 34, height: 174, location: 'Hyd', job: 'Teacher' },
//   { name: 'peter', age: 21, height: 176, location: 'Delhi' },
// ];

// const { name, age, height } = books[0];

// console.log(`${name} age is ${age} and his height is ${height} Cms`);

// const { location: currentLocation } = books[0];

// console.log(currentLocation);

// const { job: currentJob = 'Unemployed' } = books[1];

// console.log(currentJob);
// console.log(books[1]);

// const authorBooks = [
//   {
//     title: 'The Alchemist',
//     author: 'John',
//     thirdParty: {
//       goodreads: {
//         rating: 4.41, // <-- HERE
//         ratingsCount: 1733,
//         reviewsCount: 63,
//         fiveStarRatingCount: 976,
//         oneStarRatingCount: 13,
//       },
//     },
//   },
//   {
//     title: 'The power of momey',
//     author: 'peter',
//     thirdParty: {
//       goodreads: {
//         rating: 4.41, // <-- HERE
//         ratingsCount: 1733,
//         reviewsCount: 63,
//         fiveStarRatingCount: 976,
//         oneStarRatingCount: 13,
//       },
//     },
//   },
// ];

// const bookRating = authorBooks[0].thirdParty.goodreads.rating;

// console.log(bookRating);

// const printBookInfo = function (title, author, year = 'unknown') {
//   console.log(`${title} by ${author}, ${year}`);
// };

// const books = [
//   {
//     title: 'A1',
//     author: ['X1', 'Y1', 'Z1'],
//     keywords: ['key1', 'key2', 'key3'],
//     publisher: 'John',
//     programmingLanguage: 'Java'
//   },
//   {
//     title: 'A2',
//     author: ['X2', 'Y2', 'Z2'],
//     keywords: ['key4', 'key4', 'key6'],
//     publisher: 'Smith',
//     programmingLanguage: 'Python'
//   },
//   {
//     title: 'A3',
//     author: ['X3', 'Y3', 'Z3'],
//     keywords: ['key7', 'key8', 'key9'],
//     publisher: 'Victor',
//     programmingLanguage: 'C++'
//   },
// ];

// const booksAuthors = [...books[0].author, ...books[1].author];
// console.log(booksAuthors);

// const spellWord = function (name) {
//   console.log(...name);
//   const wordArray = { ...name };
//   return wordArray;
// };

// spellWord('Venkat');

// const [mainKeyword, ...rest] = books[0].keywords;

// console.log(mainKeyword, rest);

// const { publisher: bookPublisher, ...restOfTheBook } = books[1];

// console.log(bookPublisher, restOfTheBook);

// const printBookAuthorCount = function (title, ...author) {
//   return `The book ${title} has ${author.length} authors`;
// };

// const authCount = printBookAuthorCount('The Power of Money', 'X1', 'X2', 'X3');

// console.log(authCount);

// const books = [
//   {
//     title: 'A1',
//     author: ['X1', 'Y1', 'Z1'],
//     keywords: ['key1', 'key2', 'key3'],
//     publisher: 'John',
//     programmingLanguage: 'Java',
//     onlineContent: false,
//   },
//   {
//     title: 'A2',
//     author: ['X2', 'Y2', 'Z2'],
//     keywords: ['key4', 'key4', 'key6'],
//     publisher: 'Smith',
//     programmingLanguage: 'Python',
//     onlineContent: true,
//   },
//   {
//     title: 'A3',
//     author: ['X3', 'Y3', 'Z3'],
//     keywords: ['key7', 'key8', 'key9'],
//     publisher: 'Victor',
//     programmingLanguage: 'C++',
//     onlineContent: false,
//   },
// ];

// const hasExamplesInJava = function (evalBook) {
//   return evalBook.programmingLanguage === 'Java' || 'no data available';
// };

// console.log(hasExamplesInJava(books[0]));
// console.log(hasExamplesInJava(books[1]));
// console.log(hasExamplesInJava(books[2]));

// for (let i = 0; i < books.length; i++) {
//   books[i].onlineContent &&
//     console.log(`${books[i].title} provides online content`);
// }

// Coding Challenge #1

/* 
We're building a football betting app (soccer for my American friends 😅)!

Suppose we get data from a web service about a certain game (below). In this challenge we're gonna work with the data. So here are your tasks:

1. Create one player array for each team (variables 'players1' and 'players2')
2. The first player in any player array is the goalkeeper and the others are field players. For Bayern Munich (team 1) create one variable ('gk') with the goalkeeper's name, and one array ('fieldPlayers') with all the remaining 10 field players
3. Create an array 'allPlayers' containing all players of both teams (22 players)
4. During the game, Bayern Munich (team 1) used 3 substitute players. So create a new array ('players1Final') containing all the original team1 players plus 'Thiago', 'Coutinho' and 'Perisic'
5. Based on the game.odds object, create one variable for each odd (called 'team1', 'draw' and 'team2')
6. Write a function ('printGoals') that receives an arbitrary number of player names (NOT an array) and prints each of them to the console, along with the number of goals that were scored in total (number of player names passed in)
7. The team with the lower odd is more likely to win. Print to the console which team is more likely to win, WITHOUT using an if/else statement or the ternary operator.

TEST DATA FOR 6: Use players 'Davies', 'Muller', 'Lewandowski' and 'Kimmich'. Then, call the function again with players from game.scored

GOOD LUCK 😀
*/

// const game = {
//   team1: 'Bayern Munich',
//   team2: 'Borrussia Dortmund',
//   players: [
//     [
//       'Neuer',
//       'Pavard',
//       'Martinez',
//       'Alaba',
//       'Davies',
//       'Kimmich',
//       'Goretzka',
//       'Coman',
//       'Muller',
//       'Gnarby',
//       'Lewandowski',
//     ],
//     [
//       'Burki',
//       'Schulz',
//       'Hummels',
//       'Akanji',
//       'Hakimi',
//       'Weigl',
//       'Witsel',
//       'Hazard',
//       'Brandt',
//       'Sancho',
//       'Gotze',
//     ],
//   ],
//   score: '4:0',
//   scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
//   date: 'Nov 9th, 2037',
//   odds: {
//     team1: 1.33,
//     x: 3.25,
//     team2: 6.5,
//   },
// };

// // 1. Create one player array for each team (variables 'players1' and 'players2')
// const players1 = game.players[0];
// const players2 = game.players[1];
// console.log(players1);
// console.log(players2);

// // 2. The first player in any player array is the goalkeeper and the others are field players. For Bayern Munich (team 1) create one variable ('gk') with the goalkeeper's name, and one array ('fieldPlayers') with all the remaining 10 field players

// const [gk1, ...fieldPlayers1] = players1;
// const [gk2, ...fieldPlayers2] = players2;
// console.log(gk1, fieldPlayers1);
// console.log(gk2, fieldPlayers2);

// //3. Create an array 'allPlayers' containing all players of both teams (22 players)
// const allPlayers = [...players1, ...players2];
// console.log(allPlayers);

// //4. During the game, Bayern Munich (team 1) used 3 substitute players. So create a new array ('players1Final') containing all the original team1 players plus 'Thiago', 'Coutinho' and 'Perisic'
// const players1Final = [...players1, 'thiago', 'Countinho', 'Perisic'];
// console.log(players1Final);

// //5. Based on the game.odds object, create one variable for each odd (called 'team1', 'draw' and 'team2')
// const {
//   odds: { team1, x: draw, team2 },
// } = game;
// console.log(team1, draw, team2);

// //6. Write a function ('printGoals') that receives an arbitrary number of player names (NOT an array) and prints each of them to the console, along with the number of goals that were scored in total (number of player names passed in)

// const printGoals = function (...players) {
//   console.log(players);
//   console.log(`${players.length} goals were scored`);
// };

// printGoals(...game.scored);

// //7. The team with the lower odd is more likely to win. Print to the console which team is more likely to win, WITHOUT using an if/else statement or the ternary operator.

// team1 < team2 && console.log(`Team1 is likely to win`);
// team1 > team2 && console.log(`Team2 is likely to win`);

// const restaurant = {
//   name: 'Classico Italiano',
//   location: 'Via Angelo Tavanti 23, Firenze, Italy',
//   categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
//   starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
//   mainMenu: ['Pizza', 'Pasta', 'Risotto'],

//   // ES6 enhanced object literals
//   openingHours,

//   order(starterIndex, mainIndex) {
//     return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
//   },

//   orderDelivery({ starterIndex = 1, mainIndex = 0, time = '20:00', address }) {
//     console.log(
//       `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`,
//     );
//   },

//   orderPasta(ing1, ing2, ing3) {
//     console.log(
//       `Here is your declicious pasta with ${ing1}, ${ing2} and ${ing3}`,
//     );
//   },

//   orderPizza(mainIngredient, ...otherIngredients) {
//     console.log(mainIngredient);
//     console.log(otherIngredients);
//   },
// };

// Coding Challenge #2

/* 
Let's continue with our football betting app!

1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
      Odd of victory Bayern Munich: 1.33
      Odd of draw: 3.25
      Odd of victory Borrussia Dortmund: 6.5
Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉

BONUS: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
      {
        Gnarby: 1,
        Hummels: 1,
        Lewandowski: 2
      }

GOOD LUCK 😀
*/

const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

//1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")

// for (const [i, value] of game.scored.entries())
//   console.log(`Goal${i + 1}: ${value}`);

//2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)

// const odds = Object.values(game.odds);
// let sum = 0;

// for (const odd of odds) {
//   sum += odd;
// }

// let average = sum / odds.length;
// console.log(average);

/*3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
      Odd of victory Bayern Munich: 1.33
      Odd of draw: 3.25
      Odd of victory Borrussia Dortmund: 6.5
Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉*/

// for (const [team, odd] of Object.entries(game.odds)) {
//   const teamStr = team === 'x' ? 'draw' : `vicotry ${game[team]}`;
//   console.log(`Odd of ${teamStr}: ${odd}`);
// }

const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

// const commonFoods = italianFoods.intersection(mexicanFoods);
// console.log('Intersection: ', commonFoods);
// console.log([...commonFoods]);

// const italianMexicanFusion = italianFoods.union(mexicanFoods);
// console.log('Union: ', italianMexicanFusion);

// console.log([...italianMexicanFusion]);

// const uniqueItalianFoods = italianFoods.difference(mexicanFoods);
// console.log('uniqueItalianFoods: ', [...uniqueItalianFoods]);

// const uniqueMexicanFoods = mexicanFoods.difference(italianFoods);

// console.log('uniqueMexicanFoods: ', [...uniqueMexicanFoods]);

// const uniqueItalianAndMexicanFoods =
//   italianFoods.symmetricDifference(mexicanFoods);

// console.log('uniqueItalianAndMexicanFoods: ', uniqueItalianAndMexicanFoods);

// const letterSet1 = new Set(['A', 'B', 'C']);
// const letterSet2 = new Set(['C', 'D', 'E']);

// const uniqueLetterSet = letterSet1.intersection(letterSet2);
// console.log('uniqueLetterSet: ', uniqueLetterSet);

// const unionLetterSet = letterSet1.union(letterSet2);
// console.log('unionLetterSet: ', unionLetterSet);

// const uniqueLetterSet1 = letterSet1.difference(letterSet2);
// console.log('uniqueLetterSet1: ', uniqueLetterSet1);

// const uniqueLetterSet2 = letterSet2.difference(letterSet1);

// console.log('uniqueLetterSet2: ', uniqueLetterSet2);

// const symmetricLetterSet = letterSet1.symmetricDifference(letterSet2);

// console.log('symmetricLetterSet: ', symmetricLetterSet);

const rest = new Map();

rest.set('name', 'Classic Italiano');
rest.set(1, 'Firenze, Italy');
rest.set(2, 'Lisbon, Portugal');

rest
  .set('categories', ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'])
  .set('open', 11)
  .set('close', 23)
  .set(true, 'We are open')
  .set(false, 'we are close');

// console.log(rest.get('name'));
// console.log(rest.get(true));
// console.log(rest.get(1));

const time = 8;

// console.log(rest.get(time > rest.get('open') && time < rest.get('close')));

// console.log(rest.has('categories'));
// console.log(rest.delete(2));
// console.log(rest);
// // console.log(rest.clear());
// console.log(rest.size);

const arr = [5, 1, 3, 2, 6];

function double(x) {
  return x * 2;
}

function triple(x) {
  return x * 3;
}

// function binary(x) {
//   return x.toString(2);
// }

// const outPut = arr.map(double);
// console.log(outPut);
// console.log(arr.map(triple));

// console.log(arr.map(binary));

// function isOdd(x) {
//   x % 2;
// }

// function isEven(x) {
//   x % 2 === 0;
// }

// const filterOutput = arr.filter(isOdd);
// console.log(filterOutput);

// Sum or Maximum

// function findSum(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// console.log(findSum(arr));

// const output = arr.reduce(function (acc, curr) {
//   acc += curr;
//   return acc;
// }, 0);

// console.log(output);

// function maxValue(arr) {
//   let max = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }
//   return max;
// }

// console.log('max value is: ', maxValue(arr));

// const maxOp = arr.reduce(function (max, curr) {
//   if (curr > max) {
//     max = curr;
//   }
//   return max;
// }, 0);
// console.log('maxOp: ', maxOp);

// const users = [
//   { firstName: 'akshay', lastName: 'saini', age: 26 },
//   { firstName: 'donald', lastName: 'trump', age: 75 },
//   { firstName: 'elon', lastName: 'musk', age: 50 },
//   { firstName: 'deepika', lastName: 'padukone', age: 26 },
// ];

// list of full names
// ['akshay saini', 'donald trump', ... etc]

// const output = users.map(x => x.firstName + ' ' + x.lastName);

// console.log(output);

// {26 : 2, 75 : 1, 50 : 1}

// const output = users.reduce(function (acc, curr) {
//   if (acc[curr.age]) {
//     acc[curr.age] = ++acc[curr.age];
//   } else {
//     acc[curr.age] = 1;
//   }
// }, {});

// const orders = [
//   { id: 'ord_101', total: 1200, status: 'paid' },
//   { id: 'ord_102', total: 450, status: 'pending' },
//   { id: 'ord_103', total: 2990, status: 'paid' },
// ];

// const ordersById = orders.reduce((acc, order) => {
//   acc[order.id] = order;
//   return acc;
// }, {});

// const tasks = [
//   { title: 'Fix login bug', completed: true },
//   { title: 'Update README', completed: false },
//   { title: 'Deploy release', completed: true },
// ];

// const compTasks = tasks.reduce((acc, curr) => {
//   if (curr.completed) {
//     acc += 1;
//   }
//   return acc;
// }, 0);

// console.log('compTasks', compTasks);

// const students = [
//   { name: 'Aarav', grade: 'A' },
//   { name: 'Diya', grade: 'B' },
//   { name: 'Rohan', grade: 'A' },
//   { name: 'Meera', grade: 'C' },
// ];

// const stdByGrade = students.reduce((acc, curr) => {
//   if (acc[curr.grade]) {
//     acc[curr.grade].push(curr.name);
//   } else {
//     acc[curr.grade] = [curr.name];
//   }

//   return acc;
// }, {});

// console.log('stdByGrade:', stdByGrade);

// const expenses = [
//   { item: 'Groceries', category: 'food', amount: 1200 },
//   { item: 'Metro pass', category: 'transport', amount: 800 },
//   { item: 'Coffee', category: 'food', amount: 250 },
//   { item: 'Auto ride', category: 'transport', amount: 150 },
// ];

// const output = expenses.reduce((acc, curr) => {
//   if (acc[curr.category]) {
//     acc[curr.category] += curr.amount;
//   } else {
//     acc[curr.category] = curr.amount;
//   }

//   return acc;
// }, {});

// console.log(output);

// const orders = [
//   { id: 1, item: 'Book', price: 300, delivered: true },
//   { id: 2, item: 'Pen', price: 50, delivered: false },
//   { id: 3, item: 'Bag', price: 900, delivered: true },
// ];

// const totalPrice = orders.reduce((total, curr) => {
//   if (curr.delivered) total += curr.price;
//   return total;
// }, 0);

// console.log('totalPrice', totalPrice);

// const payments = [
//   { id: 'p1', method: 'upi', amount: 500 },
//   { id: 'p2', method: 'card', amount: 1200 },
//   { id: 'p3', method: 'upi', amount: 300 },
//   { id: 'p4', method: 'cash', amount: 400 },
// ];

// const output = payments.reduce((acc, curr) => {
//   if (acc[curr.method]) {
//     acc[curr.method] += 1;
//   } else {
//     acc[curr.method] = 1;
//   }

//   return acc;
// }, {});

// console.log(output);

// const cartItems = [
//   { name: 'Keyboard', price: 1500, inStock: true },
//   { name: 'Mouse', price: 700, inStock: false },
//   { name: 'Monitor', price: 12000, inStock: true },
//   { name: 'Webcam', price: 2200, inStock: false },
// ];

// const inStock = cartItems.reduce((acc, curr) => {
//   if (curr.inStock) {
//     acc.push(curr.name);
//   }
//   return acc;
// }, []);

// console.log(inStock);

// const tickets = [
//   { id: 'T-1', title: 'Login timeout', priority: 'high' },
//   { id: 'T-2', title: 'Typo in footer', priority: 'low' },
//   { id: 'T-3', title: 'Payment webhook fail', priority: 'high' },
//   { id: 'T-4', title: 'Update avatar icon', priority: 'low' },
// ];

// const highPriorityGrouping = tickets.reduce((acc, curr) => {
//   if (acc[curr.priority]) {
//     acc[curr.priority].push(curr.title);
//   } else {
//     acc[curr.priority] = [curr.title];
//   }

//   return acc;
// }, {});

// console.log(highPriorityGrouping);

// const apiLatencyMs = {
//   auth: 120,
//   users: 340,
//   orders: 210,
//   billing: 480,
// };

// const totalLatency = Object.values(apiLatencyMs).reduce((acc, curr) => {
//   acc += curr;
//   return acc;
// }, 0);

// console.log('totalLatency: ', totalLatency);

// const featureFlags = {
//   darkMode: true,
//   betaCheckout: false,
//   instantSearch: true,
//   pushAlerts: false,
// };

// const updatedFlag = Object.entries(featureFlags).reduce(
//   (acc, [flag, isEnabled]) => {
//     acc[flag] = isEnabled ? 'ENABLED' : 'DISABLED';
//     return acc;
//   },
//   {},
// );

// console.log(updatedFlag);

// const serviceCounts = {
//   auth: 42,
//   billing: 8,
//   search: 125,
//   notifications: 15,
// };

// const output = Object.entries(serviceCounts).reduce((acc, [service, count]) => {
//   if (count >= 20) {
//     acc[service] = `${count} requests`;
//   }
//   return acc;
// }, {});

// console.log(output);

// const arr1 = [5, 1, 3, 2, 6];

// const output = arr1.map(x => {
//   return x.toString(2);
// }, []);

// console.log(output);

// const filterOp = arr1.filter(x => {
//   return x > 4;
// });

// console.log(filterOp);

// const maxNum = Math.max(arr1);
// console.log(maxNum);

// const output = arr1.reduce((acc, curr) => {
//   if (acc < curr) acc = curr;
//   return acc;
// }, 0);

// console.log(output);

const users = [
  { firstName: 'akshay', lastName: 'saini', age: 26 },
  { firstName: 'donald', lastName: 'trump', age: 75 },
  { firstName: 'elon', lastName: 'musk', age: 50 },
  { firstName: 'deepika', lastName: 'padukone', age: 26 },
];

// const output = users.map(x => x.firstName + ' ' + x.lastName);

// console.log(output);

// const output = users.reduce((acc, curr) => {
//   if (curr.age < 30) {
//     acc.push(curr.firstName);
//   }
//   return acc;
// }, []);

// console.log(output);

// // const fnOutput = users.filter(x => x.age < 30).map(x => x.firstName);

// const fnOutput = users.reduce((acc, curr) => {
//   if (curr.age < 30) {
//     acc.push(curr.firstName);
//   }
//   return acc;
// }, []);

// console.log(fnOutput);

// const defect = {
//   title: 'Save button does nothing',
//   description: 'Clicking Save on the edit form produces no response.',
//   status: 'open',
// };

// console.log(defect.title);

const customers = [
  { name: 'venkat', email: 'venkat@gmail.com' },
  { name: 'john', email: 'john@gmail.com' },
];

const matchedCustomer = customers.find(
  record => record.email === 'missing@example.com',
);
// console.log(matchedCustomer);

const vendors = [
  { name: 'venkat', email: 'venkat@gmail.com' },
  { name: 'JOHN', email: 'john@gmail.com' },
  { name: 'john', email: 'smith@gmail.com' },
];

const matchedVendors = vendors.filter(record => record.name === 'ravi');

if (matchedVendors.length > 0) {
  console.log(matchedVendors.length);
} else {
  console.log('vendor details not found');
}

const findVendorsByName = (vendor, searchName) => {
  const normalizedSearch = searchName.trim();
  const vendors = vendor.filter(record =>
    record.name.includes(normalizedSearch),
  );
  return vendors;
};

// const searchString = 'JOHN'.toLowerCase();
console.log(findVendorsByName(vendors, 'Jo').length);
console.log(findVendorsByName(vendors, 'OH').length);

findVendorsByName(vendors, 'john').length;
