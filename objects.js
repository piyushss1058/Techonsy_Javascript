// 1.curly braces

// let watch = {
//     cname : "titan",
//     price : 5000,
//     warranty : "1 year"
// }

// console.log(watch);


// let book = {
//     bname : "ABC",
//     author : "jk",
//     price : [100,200,300,400],
//     info : function(){
//         return `${bname} is written by ${author}`
//     }
// }

// console.log(book);


// let bname = "PQR"
// let book = {
//     bname : "ABC",
//     author : "jk",
//     price : [100,200,300,400],
//     info : function(){
//         return `${this.bname} is written by ${this.author}`  // this points to current object 
//     }
// }

// console.log(book);

// console.log(book.price[2]);

// console.log(book.info());


// 2.using object keyword

// let student = new Object();

// student.name = "rahul";
// student.rollno = 82;

// console.log(student);


// 3.using function constructor

function employee(id,name,sal){

    this.id = id;
    this.name = name;
    this.sal = sal;
}

let emp1 = new employee(1,"piyush",60000)
let emp2 = new employee(2,"mahesh",70000)

console.log(emp1);
console.log(emp2);

