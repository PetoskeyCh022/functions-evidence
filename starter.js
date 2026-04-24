// Charles Petoskey
// 4/24/2026
// EVIDENCE: JS Functions

const greeting = 'Greetings, Earthling!';
console.log(greeting);

function getBase() {
    let input = prompt("Please enter the base length of your right triangle:");
    return parseFloat(input);
}

function getHeight() {
    let input = prompt("Please enter the height of your right triangle:");
    return parseFloat(input);
}

function calcArea(baseLength, height) {
    let area = 1 / 2 * baseLength * height;
    return area;
}

const triBase = getBase()
const triHeight = getHeight()
const triArea = calcArea(triBase, triHeight);

//results displayed in console
console.log(`The base length of the right triangle is ${triBase}`);
console.log(`The height of the right triangle is ${triHeight}`);
console.log(`The area of the right triangle is ${triArea} sq. ft.`);