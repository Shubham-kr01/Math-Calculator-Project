const buttons = document.querySelectorAll(".button");
const equation = document.querySelector(".equation");
const result = document.querySelector(".result");

const operators = ["+", "-", "×", "÷", "%"];

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.textContent;

        const music = new Audio("music.mpeg");

        // ghop
        if (value === "ghop") {
            music.currentTime = 0;
            music.play();
            
            result.textContent = "GHOP MODE ACTIVATED 🔥";
            result.style.fontSize = "22px";
            
            return;
        }

        // Clear
        if (value === "C") {
            equation.textContent = "";
            result.textContent = "";
            return;
        }

        // Backspace
        if (value === "⌫") {
            equation.textContent = equation.textContent.slice(0, -1);
            return;
        }

        // Calculate
        if (value === "=") {

            if (equation.textContent === "") {
                return;
            }

            try {

                let expression = equation.textContent;

                expression = expression.replaceAll("×", "*");
                expression = expression.replaceAll("÷", "/");

                let answer = eval(expression);

                // Limit decimal places
                if (!Number.isInteger(answer)) {
                    answer = Number(answer.toFixed(4));
                }

                result.textContent = answer;

            } catch {
                result.textContent = "Error";
            }

            return;
        }



        // Prevent operator at start
        if (
            equation.textContent === "" &&
            operators.includes(value)
        ) {
            return;
        }

        const lastChar = equation.textContent.slice(-1);



        // Prevent two operators together
        if (
            operators.includes(value) &&
            operators.includes(lastChar)
        ) {
            return;
        }



        // Decimal handling
        if (value === ".") {

            const parts = equation.textContent.split(/[+\-×÷%]/);

            const currentNumber = parts[parts.length - 1];

            if (currentNumber.includes(".")) {
                return;
            }

            if (
                equation.textContent === "" ||
                operators.includes(lastChar)
            ) {
                equation.textContent += "0.";
                return;
            }
        }

        equation.textContent += value;

    });
});