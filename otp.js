// // function generateOTP() {
// //   return Math.floor(1 + Math.random() * 9999);
// // }

// // console.log(generateOTP()); // e.g. 4827

// let root = document.getElementById('root');
// let otp1 = document.getElementById('otp')
// let num =4;
// //  let otp = ''

// function generateOTP(){
//       let otp='';

//     for(let i=0;i<4;i++){
//         otp+= Math.floor(Math.random() *10);
//     }
//       return otp;
// }

//   otp1.addEventListener('click',generateOTP())

// // console.log(number);
// // let input = prompt("enter otp..");
// // if(input == number){
// //     alert("otp verified successefully")
// // }
// // else{
// //     alert ("invalid otp")
// // }

// // console.log(otp);



let root = document.getElementById('root');
let otpBtn = document.getElementById('otp');
let verifyBtn = document.getElementById('verify');
let userInput = document.getElementById('userOtp');

let generatedOTP = "";

function generateOTP() {
    generatedOTP = "";

    for (let i = 0; i < 4; i++) {
        generatedOTP += Math.floor(Math.random() * 10);
    }

    // root.innerText = generatedOTP; // show OTP (for demo)
    console.log("Generated OTP:", generatedOTP);
}

function verifyOTP() {
    if (userInput.value === generatedOTP) {
        alert("✅ OTP verified successfully");
    } else {
        alert("❌ Invalid OTP");
    }
}

otpBtn.addEventListener('click', generateOTP);
verifyBtn.addEventListener('click', verifyOTP);

