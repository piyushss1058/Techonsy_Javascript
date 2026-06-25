// 1.freeze

// let obj = {
//     key1:"val1",
//     key2:"val2",
//     key3:"val3"
// }

// // obj.key4="val4"
// Object.freeze(obj)
// obj.key4="val4"
// console.log(obj);


// 2.seal

//  let obj = {
//     key1:"val1",
//     key2:"val2",
//     key3:"val3"
// }

// Object.seal(obj);
// console.log(obj);
// obj.key4="val4";  // can't add key and val

// obj.key3="val99" // can modify the existing key and val 
// console.log(obj); 


// 3.keys

//  let obj = {
//     key1:"val1",
//     key2:"val2",
//     key3:"val3"
// }

// console.log(Object.keys(obj));


// 4. values 

//  let obj = {
//     key1:"val1",
//     key2:"val2",
//     key3:"val3"
// }

// console.log(Object.values(obj));


// 5.entries 

//  let obj = {
//     key1:"val1",
//     key2:"val2",
//     key3:"val3"
// }

// console.log(Object.entries(obj));


// Iterating objects using foreach 

// let obj = {
//     key1:"val1",
//     key2:"val2",
//     key3:"val3"
// }

// Object.keys(obj).forEach((val) => {console.log(val,obj[val])});


// 6.assign

let obj1 = {
    key1:"val1",
    key2:"val2",
}

let obj2 = {
    key3:"val3",
    key4:"val4",
}

let newObj = Object.assign(obj1,obj2);

console.log(newObj);
