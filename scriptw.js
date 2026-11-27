let number = 2;
switch( number){
    case 1:
        console.log("Number is 1");
        break;
    case 2 :
        console.log("Number is 2");
        break;
    case 3 :
        console.log("Number is 3");
        break;
    default:
        console.log("Number is not 1,2 or 3");
        break;
}
// const marks= prompt("Enter Something")
// if (marks>=90)
// {console.log("Grade A");}
// else if (marks>=80)
// {console.log("Grade B");}
// else if (marks>=70)
// {console.log("Grade C");}

// let num1 = Number(prompt("Enter the num1"))
// let num2 =  Number(prompt("Enter the num2"))

// let operator = "-"
// switch (operator){
//     case "-":
//     console.log(num1-num2);
//     case "*":
//         console.log(num1*num2);
//     case "+":
//         console.log(num1+num2);


// }

// for (let i = 1; i <=5; i++){
//     console.log(i);
// }
// let sum = 0;
// for (let i =1; i <=5; i++){
//     sum = sum + i
// }
// sum = 0
// for (let i= 1; i<=10 ; i++){
//     if ( i%2 ==0) {
//         console.log(i)
//         sum += i
//     }

// }
// console.log("Total Sum",sum);
// let i = 1;
// while (i<= 5) {
//     console.log(i);
//     i = i+3
// }
// let n = parselent(prompt("enter the number"))
// let c =0;
// let even = 0;
// let odd =0;
// while(i<=n);
// if (i%2==0);
// even += i;


let i = 1;
do{
    console.log(i);
    i++;
}
    while(i <=5);


for(let i = 1; i <= 5; i++){
    if (i === 3){
        continue;

    }
    console.log(i)

}

for(let i = 1; i <= 5; i++){
    if (i === 3){
        break;

    }
    console.log(i)

}
const firstName = 'Asha';
const lastName = 'Sharma';

const fullName = firstName +''+lastName;
console.log(fullName)