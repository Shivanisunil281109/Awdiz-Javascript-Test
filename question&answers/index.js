// Question 1: Print numbers from 100 to 1

for(let i = 100; i >= 1; i--){
    console.log(i);
}






// // Question 2: Print numbers between 1 and 100 divisible by 7
for(let i = 1; i <= 100; i++){
    if(i % 7 === 0){
        console.log(i);
    }
}






// // Question 3: Find the sum of odd numbers between 1 and 50
let sum = 0;

for(let i = 1; i <= 50; i++){
    if(i % 2 !== 0){
        sum += i;
    }
}

console.log("Sum =", sum);








// // Question 4: Multiplication Table
let num = 5;

for(let i = 1; i <= 10; i++)
{
    console.log(`${num} x ${i} = ${num * i}`);
}








// // Question 5: Count numbers divisible by 10 between 1 and 500
let count = 0;

for(let i = 1; i <= 500; i++){
    if(i % 10 === 0){
        count++;
    }
}
console.log(count);



 // Question 6: Print numbers from 1 to 100 except divisible by 3
for(let i = 1; i <= 100; i++){
    if(i % 3 === 0){
        continue;
    }

    console.log(i);
}







// Question 8: Pattern
for(let i = 1; i <= 5; i++){
    let star = "";

    for(let j = 1; j <= i; j++){
        star += "*";
    }

    console.log(star);
}




// Question 9: Sum of Digits
let num = 1234;
let sum = 0;

while(num > 0){
    sum += num % 10;
    num = Math.floor(num / 10);
}

console.log(sum);







// Question 10: Reverse a Number
let num = 12345;
let reverse = 0;

while(num > 0){
    let digit = num % 10;
    reverse = reverse * 10 + digit;
    num = Math.floor(num / 10);
}

console.log(reverse);






// If-Else Questions
// Question 11: Divisible by 2, 3, Both or Neither
let num = 12;

if(num % 2 === 0 && num % 3 === 0){
    console.log("Divisible by both 2 and 3");
}
else if(num % 2 === 0){
    console.log("Divisible by 2");
}
else if(num % 3 === 0){
    console.log("Divisible by 3");
}
else{
    console.log("Not divisible by both");
}





// Question 12: Grading System
let marks = 85;

if(marks >= 90){
    console.log("A Grade");
}
else if(marks >= 75){
    console.log("B Grade");
}
else if(marks >= 50){
    console.log("C Grade");
}
else if(marks >= 35){
    console.log("D Grade");
}
else{
    console.log("Fail");
}





// Question 13: Marriage Eligibility
let age = 25;

if(age >= 21){
    console.log("Eligible");
}
else{
    console.log("Not Eligible");
}







// Question 13: Marriage Eligibility
let age = 25;

if(age >= 21){
    console.log("Eligible");
}
else{
    console.log("Not Eligible");
}




// Question 14: Largest Among Three Numbers
let a = 10;
let b = 50;
let c = 30;

if(a >= b && a >= c){
    console.log(a);
}
else if(b >= a && b >= c){
    console.log(b);
}
else{
    console.log(c);
}




// Question 15: Username and Password
let username = "admin";
let password = "12345";

if(username === "admin" && password === "12345"){
    console.log("Login Successful");
}
else{
    console.log("Invalid Login");
}





// Question 16: Calculator Using Switch
let num1 = 10;
let num2 = 5;
let operator = "+";

switch(operator){
    case "+":
        console.log(num1 + num2);
        break;

    case "-":
        console.log(num1 - num2);
        break;

    case "*":
        console.log(num1 * num2);
        break;

    case "/":
        console.log(num1 / num2);
        break;

    default:
        console.log("Invalid Operator");
}



// Question 18: User Roles
let role = "teacher";

switch(role){
    case "admin":
        console.log("Full Access");
        break;

    case "teacher":
        console.log("Manage Students");
        break;

    case "student":
        console.log("View Courses");
        break;

    default:
        console.log("Access Denied");
}


// Question 20: Count Even, Odd and Divisible by 5
let evenCount = 0;
let oddCount = 0;
let divisibleBy5 = 0;

for(let i = 1; i <= 200; i++){

    if(i % 2 === 0){
        evenCount++;
    }
    else{
        oddCount++;
    }

    if(i % 5 === 0){
        divisibleBy5++;
    }
}

console.log("Even =", evenCount);
console.log("Odd =", oddCount);
console.log("Divisible by 5 =", divisibleBy5);