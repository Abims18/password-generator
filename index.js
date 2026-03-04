const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordBtnOne = document.getElementById("password-btn-one")
let passwordBtnTwo = document.getElementById("password-btn-two")
let passwordLengthInput = document.getElementById("password-length")
let copyMsg = document.getElementById("copy-msg")

function getPassword() {
    let length = parseInt(passwordLengthInput.value) || 12
    let password = "";

    for (let i = 0; i < length; i++){
        let randomNum = Math.floor(Math.random() * characters.length)
        password += characters[randomNum]
    }

    return password
    
}

function generatePassword() {
    passwordBtnOne.textContent = getPassword()
    passwordBtnTwo.textContent = getPassword()
}

function copyToClip(button) {
    let password = button.textContent
    if (!password) return

    navigator.clipboard.writeText(password).then(function(){
        copyMsg.textContent = "✅ Copied to clipboard!"
        setTimeout(function(){
            copyMsg.textContent = ""
        }, 3000);
    })
}

// console.log(getPassword())