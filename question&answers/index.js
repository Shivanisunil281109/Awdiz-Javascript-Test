// For Loop Practice Questions (10)
// Question 1

// Print numbers from 1 to 20 using a for loop.


for(let i=1; i<=20; i++){
    console.log(i)
}










// Question 2

// Print numbers from 50 to 100.

// for(let i=50; i<=100; i++){
//     console.log(i)
// }

// Question 3

// Print all even numbers between 1 and 50.




let evencount =0;

for( let i=1; i<=50;i++){
   if(i%2 ===0){
      evencount++;
 
  
}
}

console.log(evencount,"evencount");




// Question 4

// Print all odd numbers between 1 and 50.

for(let i=1; i<=50;i++){
    if(i%2 === 0){
        console.log(even);
    }
}



let oddcount =0;

for( let i=1; i<=50;i++)
    {
   if(i%2 ===0){
      oddcount++;
 
  
// }
// }
// console.log(oddcount,"oddcount");





// Question 5

// Find the sum of numbers from 1 to 100.
 let sum=0;
for (let i=1; i<=100;i++)
    {   sum = sum+i;
}
 console.log(sum,"sum")






// Question 6

// Count how many numbers are divisible by 5 between 1 and 100.

let count = 0;

for(let i = 1; i <= 100; i++){

    if(i % 5 === 0){
        count++;
    }
}




// Question 7

// Print the multiplication table of 7.


for(i=1; i<=10; i++)
    {
    console.log("7*",i,"=",7*1);

}



// Question 8

// Print numbers from 20 to 1 in reverse order.
// const number =[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
// const output =number.reverse(number);
// console.log(output,"output");

// Question 9

// Find the total count of even and odd numbers between 1 and 200.



let evencount =0;
let oddcount = 0;

for( let i=1; i<=200;i++){
   if(i%2 ===0){
      evencount++;
   }else{
      oddcount++;
   }
}
console.log(evencount,"evencount");
console.log(oddcount,"oddcount");



// Question 10

// Print the square of numbers from 1 to 10.
// Example:

// 1 -> 1
// 2 -> 4
// 3 -> 9

for(let i=1; i<=10;i++);
{
(squre=i*i)
{console.log(square)

}
}



// If-Else Practice Questions (10)
// Question 1

// Check if a number is even or odd.






const number = 15;

if(number % 2 === 0){
    console.log("Even Number");
}else{
    console.log("Odd Number");
}
    






// Question 2

// Check whether a person is eligible for a driving license:

// Age > 18 → Eligible
// Age == 18 → Learner License
// Age < 18 → Not Eligible
// Question 3\



const  age =21;
if(age>18)
   {
   console.log("Eligible")
}
else if(age===18)
{
console.log("learner Licence")
}
else{
   console.log("Not Eligible");
}








// Check whether a student has passed or failed:

// Marks >= 35 → Pass
// Marks < 35 → Fail
// Question 4

const  marks =40;
if(marks>=35)
   {
   console.log("Pass")
}
else 
{
console.log("Fail")
}


const  marks =30;
if(marks>=35)
   {
   console.log("Pass")
}
else
{
console.log("Fail")
}




// Check whether a number is positive, negative, or zero.


// Question 5

// Check whether a person can vote:

// Age >= 18 → Can Vote
// Otherwise → Cannot Vote


const  age =21;

if(age>18)
   {
   console.log("can vote")
}

else{
   console.log("cannot  vote");
}







// Question 6



// Check which number is greater between two numbers.

// Question 7

// Check whether a year is a leap year or not.
// (Hint: divisible by 4)

// Question 8

// Check whether a user has completed an assignment.

// true → "Good Job!"
// false → "Please Complete It"
// Question 9

// Check whether a number is divisible by both 3 and 5.

// Question 10

// Check whether a user can enter a movie:

// Age >= 18 → Entry Allowed
// Otherwise → Entry Denied
// Switch Practice Questions (10)
// Question 1

// Create a switch statement for fruits:

// Apple
// Mango
// Banana
// Default: "Fruit Not Available"

var fruits= mango;

switch() = (fruits);
{

 case 1 ="Apple";
console.log(mango);


case 2 = "banana" ;
console.log(banana);

default console.log (Fruit Not Available);






// }

 

// Question 2

// Create a switch statement for weekdays:

// Monday
// Tuesday
// Wednesday
// Default: "Invalid Day"


// let weekdays= monday;

// switch(weekdays)
// {

 
 case 1 ="Monday"
console.log(monday);

case 2 = "tuesday" ;
console.log(tuesday);

case 2 = "wednesday" ;
console.log(wednesday);
 
default () console.log ("Invalid Day");


}





// Question 3

// Create a switch statement for months:

// January
// February
// March
// Default: "Month Not Found"
// Question 4




// Create a switch statement for grades:

// A → Excellent
// B → Good
// C → Average
// D → Needs Improvement
// Default → Invalid Grade
// Question 5



// Create a switch statement for traffic lights:

// Red → Stop
// Yellow → Wait
// Green → Go
// Default → Invalid Signal
// Question 6

// Create a switch statement for subjects:

// Math
// Science
// English
// Default → Subject Not Available
// Question 7

// Create a switch statement for payment methods:

// UPI
// Card
// Cash
// Default → Payment Method Not Supported
// Question 8

// Create a switch statement for seasons:

// Summer
// Winter
// Rainy
// Default → Unknown Season
// Question 9

// Create a switch statement for menu options:

// 1 → View Profile
// 2 → Edit Profile
// 3 → Logout
// Default → Invalid Option
// Question 10

// Create a switch statement for programming languages:

// JavaScript
// Python
// Java
// Default → Language Not Supported
// Bonus Questions (Mix of Loop + If-Else)
// Question 1

// Print numbers from 1 to 100 and display:

// "Even" if number is even
// "Odd" if number is odd







let evencount =0;

for( let i=1; i<=100;i++){
   if(i%2 ===0){
      evencount++;
 
  
}
}

// console.log(evencount,"evencount");




let oddcount =0;

for( let i=1; i<=100;i++){
   if(i%2 ===0){
      oddcount++;
 
  
}
}

// console.log(oddcount,"oddcount");



// Question 2

// Find how many numbers between 1 and 100 are divisible by 3.


for(i=1; i<=100; i++;){

}

// Question 3

// Print all numbers from 1 to 50 that are divisible by both 2 and 5.

// Question 4

// Calculate the total sum of all even numbers between 1 and 100.

// Question 5

// Print numbers from 1 to 30 and for each number:

// If divisible by 3 → Print "Fizz"
// Otherwise → Print the number itself.