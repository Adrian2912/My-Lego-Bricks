const passwordStrengthParameters = document.getElementById("passwordStrengthParameters");
const password = document.getElementById("password");
const passwordConfirmation = document.getElementById("confirmPassword");
const passwordMatching = document.getElementById("passwordMatching");
const submit = document.getElementById("submit");
let isPasswordValid = false;
let passwordsMatch = false;

function showWarning(warningType) {
    warningType.classList.remove("hidden");
}

function hideWarning(warningType) {
    warningType.classList.add("hidden");
}

function checkPasswordStrength() {
    isPasswordValid = true;
    const passwordStrengthParametersList = document.getElementsByClassName("passwordStrengthParameter");
    const passwordStrengthParametersListValues = new Array(5).fill(false);
    const specialCharacters = "~`!@#$%^&*()-_+={[}]|\\:;\"\'<,>.?/";
    if (password.value.length >= 8) {
        passwordStrengthParametersListValues[0] = true;
    }
    for (let i = 0; i < password.value.length; ++i) {
        if (password.value[i] >= 'A' && password.value[i] <= 'Z') {
            passwordStrengthParametersListValues[1] = true;
        }
        if (password.value[i] >= 'a' && password.value[i] <= 'z') {
            passwordStrengthParametersListValues[2] = true;
        }
        if (password.value[i] >= '0' && password.value[i] <= '9') {
            passwordStrengthParametersListValues[3] = true;
        }
        if (specialCharacters.includes(password.value[i])) {
            passwordStrengthParametersListValues[4] = true;
        }
    }
    for (let i = 0; i < passwordStrengthParametersListValues.length; ++i) {
        if (passwordStrengthParametersListValues[i]) {
            passwordStrengthParametersList[i].classList.replace("text-red-400", "text-green-400");
        } else {
            passwordStrengthParametersList[i].classList.replace("text-green-400", "text-red-400");
            isPasswordValid = false;
        }
    }
    if (isPasswordValid) {
        passwordConfirmation.disabled = false;
    } else {
        passwordConfirmation.disabled = true;
    }
}

function checkPasswordMatching() {
    if (password.value === passwordConfirmation.value) {
        passwordsMatch = true;
        passwordMatching.classList.replace("text-red-400", "text-green-400");
        passwordMatching.innerText = "Your passwords match";
        submit.disabled = false;
    } else {
        passwordsMatch = false;
        passwordMatching.classList.replace("text-green-400", "text-red-400");
        passwordMatching.innerText = "Your passwords do not match";
        submit.disabled = true;
    }
}

function triggerPasswordInputs() {
    password.addEventListener("focus", () => {
        showWarning(passwordStrengthParameters);
    });
    password.addEventListener("blur", () => {
        hideWarning(passwordStrengthParameters);
    });
    passwordConfirmation.addEventListener("focus", () => {
        showWarning(passwordMatching);
    });
    passwordConfirmation.addEventListener("blur", () => {
        hideWarning(passwordMatching);
    });
    password.addEventListener("input", checkPasswordStrength);
    passwordConfirmation.addEventListener("input", checkPasswordMatching);
}

export { triggerPasswordInputs, isPasswordValid, passwordsMatch, submit }