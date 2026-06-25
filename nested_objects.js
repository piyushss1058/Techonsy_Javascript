let rohit = {
    T20:{
        totalMatches:125,
        totalRuns:8000
    },
    ODI:{
        totalMatches:150,
        totalRuns:10000
    },
    Test:{
        totalMatches:43,
        totalRuns:5000
    }
}

// console.log(rohit.Test.totalRuns);

for(let key in rohit)
{
    console.log(key + ":");

    for(let k in rohit[key])
    {
        console.log(`${k} : ${rohit[key][k]}`);
        
    }
}


// let obj = {
//     key1 : "val1",
//     key2 : {
//         key3 : [1,2,3,4,5],
//         key4 : [7,11,[44,55],66],
//         key5 : {
//             key6 : "val6",
//             key7 : "val7"
//         },
//         key9 : "val9"
//     },
//     key10 : [55,666,[98,67]]
// }

// console.log(obj.key2.key3[4]); //5
// console.log(obj.key10[1]); //666
// console.log(obj.key2.key4[3]); //66
// console.log(obj.key10[2][1]); //67
// console.log(obj.key2.key5.key6); //6
// console.log(obj.key2.key4[0]); //7
// console.log(obj.key2.key9); //9
// console.log(obj.key2.key3[0]); //1
// console.log(obj.key2.key3[2]); //3









