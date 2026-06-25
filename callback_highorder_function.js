// function test(a){
//     console.log("test function");
// }

// test(function fun1(){

// })


function test(a){
    console.log("test function");
    
    a(()=>{
        console.log("arrow 1");
        
    })
}

test((b)=>{
    b();
    console.log("arrow function");
    
})

