// Remember, we're gonna use strict mode in all scripts now!
'use strict';

const x = '23';

console.log(`Here we go!`);
console.log('cool!');

console.log(`Once again welcome to dev modules`);
console.log('hello');

function likes(names) {
  // TODO
  if (names.length == 0) {
    console.log('no one likes this');
    return `no one likes this`;
  } else if (names.length == 1) {
    console.log(`${names[0]} likes this`);
  } else if (names.length == 2) {
    console.log(`${names[0]} and ${names[1]} like this`);
  } else if (names.length == 3) {
    console.log(`${names[0]}, ${names[1]} and ${names[2]} like this`);
  } else if (names.length == 4) {
    console.log(`${names[0]}, ${names[1]} and 2 others like this`);
  }
}

// likes([]);
// likes(['Peter']);
// likes(['Jacob', 'Alex']);
// likes(['Max', 'John', 'Mark']);
// likes(['Alex', 'Jacob', 'Mark', 'Max']);

// function
// oddCount(n) {
//   const oddNumbers = [];
//   let oddCount = 0;
//   if (n > 0) {
//     for (let i = 1; i < n; i++) {
//       if (i % 2 == 1) {
//         oddNumbers.push(i);
//         oddCount++;
//       }
//     }
//   }
//   return oddCount;
// }

// console.log(oddCount(7));
// console.log(oddCount(15));
// console.log(oddCount(15023));

// beginner level solution
// function accum(s) {
//   const accumArray = [];
//   for (let i = 0; i < s.length; i++) {
//     accumArray.push(s[i]);
//   }
//   return `${accumArray[0].toUpperCase()}-${accumArray[1].toUpperCase()}${accumArray[1]}-${accumArray[2].toUpperCase()}${accumArray[2]}${accumArray[2]}-${accumArray[3].toUpperCase()}${accumArray[3]}${accumArray[3]}${accumArray[3]}`;
// }

// console.log(accum('abcd'));

// same solution with expert level

// function accum(s) {
//   return s
//     .toLowerCase()
//     .split('')
//     .map((char, index) => char.toUpperCase() + char.repeat(index))
//     .join('-');
// }

// console.log(accum('abcd'));

/*Write a function that takes an integer as input, and returns the number of bits that are equal to one in the binary representation of that number. You can guarantee that input is non-negative.

Example: The binary representation of 1234 is 10011010010, so the function should return 5 in this case*/

// function countBits(n) {
//   return n.toString(2).split('1').length - 1;
// }

// console.log(countBits(1234)); // 5

// function filter_list(l) {
//   // Return a new array with the strings filtered out
//   return l.filter((item) => typeof item === 'number');
// }

// console.log(filter_list([1, 2, 'a', 'b']));
// console.log(filter_list([1, 'a', 'b', 0, 15]));
// console.log(filter_list([1, 2, 'aasf', '1', '123', 123]));

function isValidWalk(walk) {
  let northDirectioncount = 0;
  let southDirectioncount = 0;
  let eastDirectioncount = 0;
  let westDirectioncount = 0;
  let totalDirections = 0;
  for (let i = 0; i < walk.length; i++) {
    switch (walk[i]) {
      case 'n':
        northDirectioncount++;
        break;
      case 's':
        southDirectioncount++;
        break;
      case 'e':
        eastDirectioncount++;
        break;
      case 'w':
        westDirectioncount++;
        break;
    }
  }
  if (
    walk.length === 10 &&
    eastDirectioncount === westDirectioncount &&
    northDirectioncount === southDirectioncount
  ) {
    return true;
  }

  return false;
}

console.log(isValidWalk(['n', 's', 'n', 's', 'n', 's', 'n', 's', 'n', 's']));
console.log(
  isValidWalk(['w', 'e', 'w', 'e', 'w', 'e', 'w', 'e', 'w', 'e', 'w', 'e']),
);
console.log(isValidWalk(['w']));
console.log(isValidWalk(['n', 'n', 'n', 's', 'n', 's', 'n', 's', 'n', 's']));
