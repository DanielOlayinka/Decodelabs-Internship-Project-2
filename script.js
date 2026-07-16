// Initialization for ES Users
// import { Input, Ripple, initMDB } from "mdb-ui-kit";

// initMDB({ Input, Ripple });

let getform = document.getElementById('reg');

//FirstName
let getFirstName = document.getElementById('FirstName');
let getFirstNameError = document.querySelectorAll('.FirstNameError');

//LastName
let getLastName = document.getElementById('LastName');
let getLastNameError = document.getElementById('LastNameError');

//CompanyName
let getCompanyName = document.getElementById('CompanyName');
let getCompanyNameError = document.getElementById('CompanyNameError');

//Email
let getEmail = document.getElementById('Email');
let getEmailError = document.getElementById('EmailError');

//Phone
let getPhone = document.getElementById('Phone');
let getPhoneError = document.getElementById('PhoneError');

let getaddress = document.getElementById('address');

//Error
const mssg = document.querySelector('.msg')

//success
const success = document.querySelector('.successMsg')

let list = document.getElementById('list')

getform.addEventListener('submit',(evt)=>{
    evt.preventDefault()
    if(!getFirstName.value || !getPhone.value  || !getEmail.value || !getLastName.value || !getCompanyName.value ){
        getFirstNameError.forEach(error =>{
         error.innerHTML = '<p style="color:red; font-size:16px; padding:0; margin-top:-18px; font-weight:600;"> INVALID INPUT </p>'
        })
        mssg.classList.add('error')
        mssg.innerHTML = '<h2>Please Complete all the Fields</h2>'
    }else{
        getFirstNameError.innerHTML = ''
         mssg.classList.remove('error')

        getFirstNameError.forEach(error =>{
         error.innerHTML = '<p style="display:none;"> INVALID INPUT </p>'})

        const li = document.createElement('li')
        li.appendChild(document.createTextNode(`${getFirstName.value}: ${getLastName.value}: ${getEmail.value}: ${getPhone.value} `))
        list.appendChild(li);

        success.classList.add('success')
        success.innerHTML = '<h2>User Succesfully Added</h2>'

        getFirstName.value = ''
        getLastName.value = ''
        getEmail.value = ''
        getPhone.value = ''
        getCompanyName.value = ''
        getaddress.value = ''
        
        
    }
    
    setTimeout(()=>{
        success.classList.remove('success');
        success.innerHTML = ''
    }, 3000);
})
