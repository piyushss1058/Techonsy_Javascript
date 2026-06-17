var a = ""

for(var i = 1; i <= 9; i++)
{
    for(var k = 1; k <= 6; k++)
    {
        if(i == 1 || i == 5 || k == 1 || (k == 6 && i < 5))
        {
            a = a + "* "
        }
        else
        {
            a = a + "  "
        }
    }

    for(var j = 1; j <= 6; j++)
    {
        a = a + " "
    }

    a = a + "\n"
}

console.log(a);