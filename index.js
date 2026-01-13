// Dom elements

let input1 = document.getElementById("one")
let input2 = document.getElementById("two")
let operations = document.getElementById("operator")
let calcBtn = document.getElementById("calculate")
let clearBtn = document.getElementById("clear")
let revealEl = document.getElementById("results")


calcBtn.addEventListener("click", function () {
    let num1 = Number(input1.value)
    let num2 = Number(input2.value)

    if(isNaN(num1) || isNaN(num2)) {
        revealEl.textContent = "Please enter valid number"
    } else {
        let op = operations.value
        if(op === "+") {
            result = num1 + num2
        } else if(op === "-") {
            result = num1 - num2
        } else if(op === "*") {
            result = num1 * num2
        } else if(op === "/") {
            if (num2 === 0 ) {
                result = num1 / num2
            }
        }
    } 
    revealEl.textContent = result
} )


clearBtn.addEventListener("click", function () {
    input1.value = ""
    input2.value = ""
    operations.value = "+"
    revealEl.textContent = ""
})