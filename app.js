
//variables
var loginEmail = document.getElementById("floatingInput")
var loginPassword = document.getElementById("floatingPassword")
var signupUserName = document.getElementById("userName")
var signupEmail = document.getElementById("email")
var signupPassword = document.getElementById("password")
var signupCPassword = document.getElementById("cPassword")
let btn_login = document.getElementById("btn-login")
let btn_signup = document.getElementById("btn-Signup")
let loginToggle = document.getElementById("login")
let signUpToggle = document.getElementById("Sign-up")
let loginForm = document.getElementById("login-form")
let signUPForm = document.getElementById("sign-up-form")
console.log(loginEmail, loginPassword, signupCPassword, signupEmail, signupPassword, signupUserName, btn_login, btn_signup, loginToggle, signUpToggle, loginForm, signUPForm);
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

loginToggle.addEventListener("click", () => {
  signUPForm.classList.add("d-none")
  loginForm.classList.remove("d-none")
  loginToggle.style.backgroundColor = "#AEBBDD"
  signUpToggle.style.backgroundColor = "#2A49A3"
})
signUpToggle.addEventListener("click", () => {
  signUPForm.classList.remove("d-none")
  loginForm.classList.add("d-none")
  signUpToggle.style.backgroundColor = "#AEBBDD"
  loginToggle.style.backgroundColor = "#2A49A3"
})

let users = [
  { userName, email, password }
]
function getUsers(users) {
  return JSON.parse(localStorage.getItem(users))|| []
}

btn_login.addEventListener("click", (e) => {
  e.preventDefault()
  let users = getUsers()
  let foundUser = users.find(user => {
    user.email === loginEmail.value
    user.password === loginPassword.value
  })
  isEmpty(loginEmail)
    ? showAlert("error", "Email Required", "please Enter Your Email")
    : isEmpty(loginPassword)
      ? showAlert("error", "Password Required", "Please Enter Your Password")
      : foundUser
      ? loginSuccess(foundUser)
      : showAlert("Error","invalid Credentials","Email is not Registered or Wrong Password")
     
})
function loginSuccess(user) {
  localStorage.setItem(user,JSON.stringify(user))
  showAlert("success","Login Success","Welcome ")
}

// function saveLoginEmailToLocalStorage() {
//   let user = {
//     email: loginEmail.value,
//     password: loginPassword.value

//   }
//   localStorage.setItem("loginUser", JSON.stringify(user))
//   showAlert("success", "loginSuccess", "data saved to LocalStorage")
// }



function emailExists(email) {
  let users = getUsers()
  return users.some(user=>user.email===email)
}
function saveSignup() {
  let users = getUsers()
  let NewUser = {
    userName: signupUserName.value,
    email: signupEmail.value,
    password: signupPassword.value,
    cpassword: signupCPassword.value,
  }
  users.push(NewUser)
  localStorage.setItem("signUpUser", JSON.stringify(users))
    showAlert("success", "Signup Success", "Account created successfully");
}
btn_signup.addEventListener("click", (e) => {
  e.preventDefault()
  isEmpty(signupUserName)
    ? showAlert("error", "UserName is Required", "please Enter Your User Name")
    : isEmpty(signupEmail)
      ? showAlert("error", "Email Required", "please Enter Your Email")
      : isEmpty(signupPassword)
        ? showAlert("error", "Password Required", "Please Enter Your Password")
        : isEmpty(signupCPassword)
          ? showAlert("error", "Password Required", "Please Enter Your Password")
          : signupPassword.value !== signupCPassword.value
            ? showAlert("error", "Password Mismatch", "Passwords do not match")
                : emailExists(signupEmail.value)
    ? showAlert("error", "Email Already Exists", "Use a different email")
    : saveSignup();

})
// function saveSignUpEmailToLocalStorage() {
//   let NewUser = {
//     userName: signupUserName.value,
//     email: signupEmail.value,
//     password: signupPassword.value,
//     Cpassword: signupCPassword.value

//   }
//   localStorage.setItem("SignUpUser", JSON.stringify(NewUser))
//   showAlert("success", "loginSuccess", "data saved to LocalStorage")
// }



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
