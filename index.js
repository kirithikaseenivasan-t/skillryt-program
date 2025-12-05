console.log("my first js");
let a = 5;
var b = 10;
const c = a+ b;

console.log(a);
console.log(b);
console.log(c);

//data type
let str ="this is a string";
let num = 42;
let bool = true;
let arr =[1,2,3]
let obj ={key:"value"};
console.log(typeof str);
console.log(typeof num);
console.log(typeof bool);
console.log(typeof arr);
console.log(typeof obj);

//string methods
let message ="hello javascript";
console.log(message.lenth);
console.log(message.toUpperCase);
console.log(message.toLowerCase);
console.log(message.trim());
console.log(message.charAt(7));
console.log(message.indexOf("javascript"));
console.log(message.slice(7,17));
console.log(message.replace("javascript","my first js"));
console.log(message);

// array methods
let numbers = [70,10,20,30,40,50];
numbers.push(60);
console.log(numbers);
numbers.pop();
console.log(numbers);
numbers.shift();
console.log(numbers);
numbers.unshift(5);
console.log(numbers);
console.log(numbers.indexOf(30));
console.log(numbers.slice(1.4));
console.log(numbers.join(" @ "));
console.log(numbers.sort());


//object manoipulation
let person ={
    name: "alice",
    age: "31",
    city: "chennai",
};
console.log(person.name);
console.log(person.age);
console.log(person.age =31);
person.county ="USA";
console.log(person);

//arry of objects
let student = [

    {
        id:1,
        name: "Bob",
        grade: 85

    },
     
    {
       id: 2,
       name: "carol",
       grade: 92
    },
     
    

    {
        id: 3,
        name: "dave",
        grade: 78
    }

];

console.log(student);
console.log(student[0].name);

student.forEach(student=> {
    console.log(`${student.name} scored ${student.grade}`);
});


//nested objects

let company ={
    name:"tech crop",
   address: {
   street:"123 mani st",
    city: "san francisco",
    state:"CA",
},

employees: [
    {name: "eve", position: "devoloper"},
    { name: "frank", position: "designer"}
]

}
console.log(company.address.city);
console.log(company.employees[0].name);
console.log(company.employees[1].position+company.employees[0].position);
console.log(company.employees.position);

 //condtional statement
 
 
 // if statement
 // if else statement
 // if else if else statement
 // switch statement
 // ternary (conditional)operator

 // if statement
 let ab = 10;
 if (ab>10){
    console.log(flase);
 }

 if(ab<=10){
    console.log(true);
 }

 // if else statement
let age =13;
if(age>=18){
    console.log("Eligible for vote");
}
else{
    console.log("not Eligible for vote");
}
// if else if else statement
let score =75;

if (score >= 90) 
{
console.log("grade:A");
} else if(score >= 80){
    console.log("grade:B");
}else if(score >=70){
    console.log("graded:c");
}
else {
    console.log("grade:f")
}
// switch statement
//evaluates an expression and execute code based on matching case
let day = 6;
let dayname;

switch(day){
    case 1:dayname= "monday";
    case 2:dayname= "tuesday";
}