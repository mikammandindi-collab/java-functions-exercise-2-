function sum(number) {
    if (typeof number !== "number" || number % 1 !== 0) {
        return "The value passed is not a number";
    }

    let total = 0;

    for (let i = 0; i <= number; i++) {
        total = total + i;
    }

    return total;
}

console.log(sum(5));
console.log(sum(10));
console.log(sum("hello"));

function factorial(number) {
    let total = 1;

    for (let i = number; i > 0; i--) {
        total = total * i;
    }

    return total;
}

console.log(factorial(4));


function funkyMath(a, b, c, d) {

    if (arguments.length === 2) {
        return b - a;
    }

    if (arguments.length === 3) {
        return a + b + c;
    }

    if (arguments.length === 4) {
        return (a + b) / (c + d);
    }
}

console.log(funkyMath(10, 5));
console.log(funkyMath(2, 3, 4));
console.log(funkyMath(8, 2, 3, 5));


let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 !== 0) {
        oddNumbers.push(numbers[i]);
    }
}

oddNumbers.sort(function(a, b) {
    return a - b;
});

console.log(oddNumbers);

let me = {
    firstName: "Mika",
    lastName: "Mandindi",
    age: 21,
    favouriteColour: "Pink",
    dreamCar: "Mercedes-Benz"
};


me.favouriteFood = "Pizza";

delete me.age;

console.log(me);
