// let a = "HELLO"
// //       01234

// a[0] = "w"
// console.log(a); // String is immutable - we cannot modify


// template literals

// let name = `Piyush`;

// console.log("hello my name is "+name+"..."); // Normal way

// console.log(`hello my nme is ${name}...`); // using template literals

// console.log(`addition is 10+10`);

// console.log(`addition is ${10+10}`);


// iterating a string

// 1.normal for loop

// let str = "hello world";

// for(let i = 0; i < str.length; i++)
// {
//     console.log(str[i]);
    
// }

// 2.for of loop

// for(let ch of str)
// {
//     console.log(ch);
    
// }


// in-built methods of string

let str = "hello"
let str1 = "HELLO"
let str2 = "HELLO WORLD"
console.log(str.charAt(2));
console.log(str.concat(" world"));
console.log(str.endsWith("w"));
console.log(str.startsWith("h"));
console.log(str.includes('e'));
console.log(str.indexOf('h'));
console.log(str.replace('h','w'));
console.log(str.replace('l','w'));
console.log(str.replaceAll('l','w'));
console.log(str.substring(1,3)); // char at index 3 will not be considered i.e n-1
console.log(str.toUpperCase());
console.log(str1.toLowerCase());
console.log("WORLD".toLowerCase());
console.log(str.slice(1,3));
console.log("    hey    ".trim());
console.log(str.valueOf());
console.log(str2.split(" "));
