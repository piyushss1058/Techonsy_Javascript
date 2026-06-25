// let user = document.getElementById("user")

// let pass = document.getElementById("pass")

// let username = "admin"
// let password = "admin123"

// function getclick(){
//     if(pass.value == password && user.value == username)
//     { 
//         alert("Login successfully")
//     }
//     else
//     {
//         alert("Login Unsuccessful")
//     }
// }

// //   document.write('<input type="text" id="phone" placeholder="Enter phone no : ">');
  
// //    <button onclick="getclick2()">Submit</button>

// function getclick1()
// {
//     document.write('<input type="text" id="phone" placeholder="Enter phone no : "><br><br>');
//     document.write('<button onclick="getclick2()">Submit</button> <br><br>');
// }

// function getclick2()
// {
//     alert("OTP will be sent to your mobile no");
//     document.write('<input type="text" id="phone" placeholder="Enter OTP : "><br><br>');
//     document.write('<button onclick="getclick3()">Submit</button> <br><br>');
    
//     let rand = Math.random();
//     alert("OTP : " + (Math.ceil(Math.random()*10000)));
//     // document.write('<button onclick="getclick3()">Submit</button> <br><br>');
// }

// function getclick3()
// {
//     document.write("Done with it")
// }



let user = document.getElementById("user");
let pass = document.getElementById("pass");

let username = "admin";
let password = "admin123";

let generatedOtp = "";
let otpExpireTime = 0;
let timerInterval = null;
let otpBlocked = false;

// LOGIN
function getclick() {
    if (user.value === username && pass.value === password) {
        alert("Login successful");
    } else {
        alert("Login unsuccessful");
    }
}

// FORGOT PASSWORD BUTTON
function getclick1() {
    document.getElementById("phoneSection").style.display = "block";
    document.getElementById("otpSection").style.display = "none";
}

// PHONE SUBMIT -> SEND OTP
function getclick2() {
    let phone = document.getElementById("phone").value;

    if (otpBlocked) {
        alert("Please retry after 15 sec");
        return;
    }

    if (phone.trim() === "") {
        alert("Please enter phone number");
        return;
    }

    alert("OTP will be sent to your mobile no");

    // Generate 4 digit OTP
    generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    alert("OTP : " + generatedOtp);

    // OTP valid for 15 sec
    otpExpireTime = Date.now() + 15000;

    document.getElementById("otpSection").style.display = "block";
    document.getElementById("otp").value = "";

    startTimer(15);
}

// VERIFY OTP
function getclick3() {
    let enteredOtp = document.getElementById("otp").value;

    // If blocked, don't allow verification
    if (otpBlocked) {
        alert("Invalid OTP, please retry after 15 sec");
        return;
    }

    // If time already expired
    if (Date.now() > otpExpireTime) {
        alert("Invalid OTP, please retry after 15 sec");
        blockOtpFor15Sec();
        return;
    }

    // If OTP correct
    if (enteredOtp === generatedOtp) {
        clearInterval(timerInterval);
        document.getElementById("timerText").innerText = "";
        alert("Done with it");
        document.getElementById("otpSection").style.display = "none";
        document.getElementById("phoneSection").style.display = "none";
    } else {
        alert("Invalid OTP, please retry after 15 sec");
        blockOtpFor15Sec();
    }
}

// START 15 SECOND TIMER
function startTimer(seconds) {
    clearInterval(timerInterval);

    let timeLeft = seconds;
    let timerText = document.getElementById("timerText");

    timerText.innerText = "OTP expires in " + timeLeft + " sec";

    timerInterval = setInterval(() => {
        timeLeft--;
        timerText.innerText = "OTP expires in " + timeLeft + " sec";

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerText.innerText = "OTP expired";
        }
    }, 1000);
}

// BLOCK FOR 15 SEC AFTER WRONG OTP / EXPIRED OTP
function blockOtpFor15Sec() {
    otpBlocked = true;
    clearInterval(timerInterval);

    let timerText = document.getElementById("timerText");
    let waitTime = 15;

    timerText.innerText = "Retry after " + waitTime + " sec";

    let blockInterval = setInterval(() => {
        waitTime--;
        timerText.innerText = "Retry after " + waitTime + " sec";

        if (waitTime <= 0) {
            clearInterval(blockInterval);
            otpBlocked = false;
            generatedOtp = "";
            otpExpireTime = 0;
            document.getElementById("otpSection").style.display = "none";
            timerText.innerText = "";
            alert("You can request OTP again now");
        }
    }, 1000);
}
