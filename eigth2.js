// var a = ""

// for(var i = 1; i <= 4; i++)
// {
//     for(var j = 1; j <= 4; j++)
//     {
//         a = a + "* "
//     }
//     a = a + "\n"
// }

// console.log(a);


// var a = ""

// for(var i = 1; i <=4; i++)
// {
//     for(j = 1; j <= i; j++)
//     {
//         a = a + "*"
//     }
//     a = a + "\n"
// }

// console.log(a);


// var a = ""

// for(var i = 1; i <= 4; i++)
// {
//     for(var j = 4; j >= i; j++)
//     {
//         a = a + "* "
//     }
//     a = a + "\n"
// }

// console.log(a);


var a = ""

for(var i = 1; i <= 4; i++)
{
    for(var j = 1; j <= i; j++)
    {
        a = a + "  "
    }

    for(var k = 4; k >= i; k--)
    {
        a = a + "* "
    }
    a = a + "\n"
}

console.log(a);
