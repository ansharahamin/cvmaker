
//variables
var loginEmail  = document.getElementById("floatingInput")
var loginPassword  = document.getElementById("floatingPassword")
var signupUserName  = document.getElementById("userName")
var signupEmail  = document.getElementById("email")
var signupPassword  = document.getElementById("password")
var signupCPassword  = document.getElementById("cPassword")
let btn_login = document.getElementById("btn-login")
let btn_signup = document.getElementById("btn-Signup")
console.log(loginEmail,loginPassword,signupCPassword,signupEmail,signupPassword,signupUserName);
//form validation

//Empty Feild Validation
function isEmpty(input) {
  return input.value.trim() === ""
}
//show alert
function showAlert(type, title, text) {
  Swal.fire({
    icon: type,
    title: title,
    text: text,
  });
}

btn_login.addEventListener("click",()=>{
  isEmpty(loginEmail)
  ? showAlert("error","Email Required","please Enter Your Email")
  : isEmpty(loginPassword)
  ? showAlert("error","Password Required","Please Enter Your Password")
  : saveLoginEmailToLocalStorage()
})

// btn_login.addEventListener("click",()=>{
// if (loginEmail.value.trim()="") {
// Swal.fire({
//   title: "Good job!",
//   text: "You clicked the button!",
//   icon: "success"
// });
// } else {
//         Swal.fire({
//   icon: "error",
//   title: "Enter your email",
//   text: "Something went wrong!",
//   footer: '<a href="#">Why do I have this issue?</a>'
// });
// }
// })
