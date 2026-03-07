// Declare empty array
let numbers = [];

//Create a variable that starts in 1
let i = 1;
//The while start and it will finish when the number was 21
while (i < 21) {

    // Insert numbers
    numbers.push(i);
    i++;
}

console.log(numbers);


//Print all values using one for loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}


// Part 2 — Skip all even numbers
for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] % 2 === 0) {
        continue;
    }

    console.log(numbers[i]);
}


// Part 3 — Stop when reaching number 10
for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] === 10) {
        break;
    }

    console.log(numbers[i]);
}