// Exercise 1
function checkNumber(num1, num2) {
  return num1 === 50 || num2 === 50 || num1 + num2 === 50;
}
console.log(checkNumber(5, 50));

// Exercise 2
function removeChar(str, position) {
  let before = str.slice(0, position);
  let after = str.slice(position + 1);
  return before + after;
}
console.log(removeChar("ciao", 1));

/// Exercise 3
function checkRange(n1, n2) {
  return (
    (n1 >= 40 && n1 <= 60 && n2 >= 40 && n2 <= 60) ||
    (n1 >= 70 && n1 <= 100 && n2 >= 70 && n2 <= 100)
  );
}
console.log(checkRange(40, 60));

// Exercise 4
function checkCity(city) {
  return city.startsWith("Los") || city.startsWith("New") ? city : false;
}
console.log(checkCity("Alabama"));

// Exercise 5
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(sumArray([1, 2, 3, 4]));

// Exercise 6
function checkArray(arr) {
  return !arr.includes(1) && !arr.includes(3);
}
console.log(checkArray([1, 2, 3, 4]));

// Exercise 7
function angleType(angle) {
  if (angle < 90) return "angolo acuto";
  if (angle === 90) return "angolo retto";
  if (angle < 180) return "angolo ottuso";
  return " angolo piatto";
}
console.log(angleType(80));

// Exercise 8
function createAcronym(sentence) {
  let acronym = "";
  for (const word of sentence.split(" ")) {
    acronym += word[0];
  }
  return acronym.toUpperCase();
}
console.log(createAcronym("fabbrica italiana automobili torino"));
