let user = document.getElementById("user");
let pass = document.getElementById("pass");

let username = "admin";
let password = "admin123";

let otp = "";
let otpTime = 0;
let wait = false;

// LOGIN
function getclick() {
    if (user.value === username && pass.value === password) {
        alert("Login successful");
    } else {
        alert("Login unsuccessful");
    }
}

// FORGET PASSWORD
function getclick1() {
    if (wait) {
        alert("Please wait for 15 seconds before trying again");
        return;
    }

    let phone = prompt("Enter phone number:");

    if (phone === null || phone.trim() === "") {
        alert("Phone number is required");
        return;
    }

    alert("OTP will be sent to your mobile no");

    otp = Math.floor(1000 + Math.random() * 9000);
    alert("OTP is: " + otp);

    otpTime = Date.now();

    let userOtp = prompt("Enter OTP:");

    // if user presses cancel or leaves empty
    if (userOtp === null || userOtp.trim() === "") {
        alert("No OTP entered");
        startWait();
        return;
    }

    let currentTime = Date.now();
    let diff = (currentTime - otpTime) / 1000;

    // if more than 15 sec passed
    if (diff > 15) {
        alert("Invalid OTP, please retry after 15 sec");
        startWait();
        return;
    }

    // if OTP correct
    if (userOtp == otp) {
        alert("Done with it");
    } else {
        alert("Invalid OTP, please retry after 15 sec");
        startWait();
    }
}

// 15 second wait function
function startWait() {
    wait = true;

    setTimeout(function () {
        wait = false;
        alert("Now you can try forgot password again");
    }, 15000);
}