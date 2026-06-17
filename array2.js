let arr = [1,2,3]

let arr2 = arr.map((val)=>{return val*val*val})
console.log(arr2);

let arr3 = arr2.filter((val)=>{return val%2==1})
console.log(arr3);

let arr4 = arr3.reduce((current,next)=>{
    return current*next
}) 

console.log(arr4);




