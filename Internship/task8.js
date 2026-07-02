let a = 2;
let b = 88;

let sum = a+b;
console.log("Sum is ",sum)
a = a**5
console.log("a power 5 is ",a)
b = b % 32;
console.log("Modulus of b with 32 ",b)
a++;
console.log("a++ is ", a)
let c = true;
c =!c;
console.log(c)
console.log(a)
console.log(b)
console.log((a>b))

let age = prompt("Enter your age:");


//let message = (age>=18) ? "Adult" : "Minor"
//console.log(message);

if(age<=18){
    console.log("MInor")
}
else{
    console.log("Adult")
}