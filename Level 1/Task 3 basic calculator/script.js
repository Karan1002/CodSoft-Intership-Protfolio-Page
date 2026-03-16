let inputBox = document.getElementById("inputbox");
let buttons = document.querySelectorAll("button");

let calculation = "";

let btnArray = Array.from(buttons);

btnArray.forEach(function (button) {

    button.addEventListener("click", function (e) {

        let btnValue = e.target.innerText;

        if (btnValue === "=") {

            try {
                calculation = eval(calculation);
                inputBox.value = calculation;
            }
            catch {
                inputBox.value = "Error";
                calculation = "";
            }

        }

        else if (btnValue === "AC") {
            calculation = "";
            inputBox.value = "";
        }

        else if (btnValue === "DEL") {
            calculation = calculation.slice(0, -1);
            inputBox.value = calculation;
        }

        else {
            calculation += btnValue;
            inputBox.value = calculation;
        }

    });

});