// Q1 Find the number of digits 
// Take a number from the user and print the count of digits in that number. 
// Note: You have to complete Find_Digits. No need to take any input.

// let int = 12355;
// let str = int.toString();
// for(let i = 0; i<int.length;i++){
//     console.log(str[i]);
    
// }
// console.log(str.length);


// Q2 Find the Fives. 
// Among all the digits from 0−9, PrepBuddy likes number 5. He has a number and wants you to find out the number of times 5 occurred in the given number. 
// Note: You have to complete Find_Five. No need to take any input.

// function findfive(num){
// let count = 0;
// let str1 = num.toString();

// for(let i = 0; i<str1.length;i++){
//     if(str1[i]==='5'){
//         count++;
//     }
    
// }
// return count;

// }

// console.log(findfive(9759759750055));




// Q3 Find Sum 
// You are given an integer N, and your task is to find the sum of all the even integers starting from 11 upto N (N inclusive). 
// Note: You have to complete findSum function. No need to take any input.


// function findSum(N){
// let sum = 0;
// {
//     for(let i = 11; i<=N;i++){
//         if(i % 2 == 0){
//             sum = sum+i;
//         }
//     }
// }
// return sum;
// }
// console.log(findSum(50));



// Q4 Find the sum of the digits of a given number. 
// Write a program that takes a number from the user and get the sum of the digits present in the number. 
// Note: You have to complete Number_Sum. No need to take any input.


// function NumberSum(num){
// let sum = 0;
// let str = num.toString();
//    for(let i = 0; i<str.length;i++){
//     sum = sum+Number(str[i]);
//    }
//    return sum;
// }
// console.log(NumberSum(12345));


// Q5 Print the Odds. 
// Write a program which takes a number from user and print all odd numbers in between 2 and N, but print 2 first. 
// Note: You have to complete Print_Odd. No need to take any input.

// function print_odd(N){
//     let odd = 0;
//     console.log(2);
    
//     for(let i=2;i<N;i++){
//         if(i%2 !== 0){
//             console.log(i);
            
//         }

//     }
// }
// console.log(print_odd(24))



// Q6 Print the Pattern. 
// Write a program which ask user for no of lines and print a pattern using an asterik . 
// Note: You have to complete Print_pattern. No need to take any input.

// function print_pattern(N){
// for(let i=1;i<=N;i++){
//     let line = ""
//     for(let j=1;j<=i;j++){
//      line += "*"
//     }
//      console.log(line);
     
// }
// }
// print_pattern(5);


// Q7 Check whether a Number is a prime or not. 
// Write a program which takes a number from user and check whether number is prime number or not a prime number. 
// Note: You have to complete Prime_Check. No need to take any input.


// function prime_check(num){
//     for(let i=2; i<=num/2;i++){
//         if(num%i==0)
//         return "notprime";
//     }

  
//         return 'prime';
// }
// console.log(prime_check(57));
// console.log(prime_check(2));




// Q8 Print Numbers 
// You are given an integer N, and your task is to print all the integers starting from 11 till N (N inclusive). 
// Note: You have to complete printNumbers function. No need to take any input.


// function printNumbers(N){
// for(let i=0;i<=N;i++){
//    console.log(i);
   
// }
// }
// console.log(printNumbers(5));




// Q9 Print the Table 
// Write a program which takes a number from user and print the table. 
// Note: You have to complete Print_Table. No need to take any input. 

function print_table(N){
    for(let i=1;i<=10;i++){
        let prod = N*i;
        console.log(`${N}*${i}=${prod}`);
        

    }
}
console.log(print_table(5))