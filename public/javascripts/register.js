import { triggerPasswordInputs, isPasswordValid, passwordsMatch, submit } from './passwordOperations.js'

triggerPasswordInputs();
let isUsernameValid = false;
const username = document.getElementById('username'); 
const usernameValidity = document.getElementById("usernameValidity");

username.addEventListener("focus", () => {
    usernameValidity.classList.remove("hidden");
});
username.addEventListener("blur", () => {
    usernameValidity.classList.add("hidden");
});
username.addEventListener("input", checkUsernameValidity);

function checkUsernameValidity() {
    isUsernameValid = true;
    if (!username.value.length) {
        isUsernameValid = false;
    }
    for (let i = 0; i < username.value.length; ++i) {
        if (username.value[i] === ' ') {
            isUsernameValid = false;
        }
    }
    if (isUsernameValid) {
        usernameValidity.classList.replace("text-red-400", "text-gray-400");
        submit.disabled = false;
    } else {
        usernameValidity.classList.replace("text-gray-400", "text-red-400");
        submit.disabled = true;
    }
}
