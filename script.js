const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const historyList = document.getElementById("historyList");

let expression = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        if(value === "AC"){

            expression = "";
            display.value = "";
        }

        else if(value === "DEL"){

            expression = expression.slice(0,-1);
            display.value = expression;
        }

        else if(value === "="){

            try{

                let result = eval(expression);

                let historyItem =
                    document.createElement("li");

                historyItem.textContent =
                    `${expression} = ${result}`;

                historyList.prepend(historyItem);

                expression = result.toString();
                display.value = expression;
            }

            catch{

                display.value = "Error";
                expression = "";
            }
        }

        else{

            expression += value;
            display.value = expression;
        }

    });

});

document.addEventListener("keydown",(event)=>{

    const key = event.key;

    if("0123456789+-*/.%".includes(key)){

        expression += key;
        display.value = expression;
    }

    else if(key === "Backspace"){

        expression = expression.slice(0,-1);
        display.value = expression;
    }

    else if(key === "Enter"){

        try{

            let result = eval(expression);

            let historyItem =
                document.createElement("li");

            historyItem.textContent =
                `${expression} = ${result}`;

            historyList.prepend(historyItem);

            expression = result.toString();
            display.value = expression;
        }

        catch{

            display.value = "Error";
            expression = "";
        }
    }

});