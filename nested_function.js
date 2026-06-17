function fun1(){
    console.log("fun1");
    function fun2(){
        console.log("fun2");
        function fun3(){
            console.log("fun3");
        }
        fun3()
    }
    fun2()
}

fun1()


// first in last out