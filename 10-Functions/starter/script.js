function createFunctions() {
  var functions = [];

  for (var i = 0; i < 3; i++) {
    let j = i;

    functions.push(function () {
      console.log(j);
    });
  }

  return functions;
}

const result = createFunctions();

result[0]();
result[1]();
result[2]();
