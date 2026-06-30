/* ===================== ELEMENTS ===================== */

let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

/* ===================== CALCULATOR ===================== */

function append(value){
    display.value += value;
}

function clearAll(){
    display.value = "";
}

function deleteOne(){
    display.value = display.value.slice(0, -1);
}

function calculate(){
    try{
        let result = Function("return " + display.value)();
        addToHistory(display.value + " = " + result);
        display.value = result;
    }catch{
        alert("Invalid expression");
    }
}

function square(){
    let value = parseFloat(display.value);
    if(isNaN(value)) return;
    let result = value * value;
    addToHistory(value + "² = " + result);
    display.value = result;
}

function sqrt(){
    let value = parseFloat(display.value);
    if(isNaN(value)) return;
    let result = Math.sqrt(value);
    addToHistory("√" + value + " = " + result);
    display.value = result;
}

/* ===================== HISTORY ===================== */

function addToHistory(text){
    let li = document.createElement("li");
    li.textContent = text;
    historyList.prepend(li);
}

function clearHistory(){
    historyList.innerHTML = "";
}

/* ===================== DARK MODE ===================== */

function toggleTheme(){
    document.body.classList.toggle("dark");
}

/* ===================== KEYBOARD SUPPORT (FIXED) ===================== */

document.addEventListener("keydown", function(e){

    // Only allow keyboard if calculator display is focused
    if(document.activeElement !== display){
        return;
    }

    if(!isNaN(e.key) || "+-*/.%".includes(e.key)){
        append(e.key);
    }

    if(e.key === "Enter") calculate();
    if(e.key === "Backspace") deleteOne();
    if(e.key === "Escape") clearAll();
});

/* ===================== GOOGLE STYLE CURRENCY ===================== */

async function loadCurrencies(){
    try{
        let response = await fetch("https://open.er-api.com/v6/latest/USD");
        let data = await response.json();
        let currencies = Object.keys(data.rates);

        let fromSelect = document.getElementById("fromCurrency");
        let toSelect = document.getElementById("toCurrency");

        let currencyDisplay = new Intl.DisplayNames(['en'], { type: 'currency' });

        currencies.sort();

        currencies.forEach(code => {

            let currencyName = currencyDisplay.of(code) || code;

            let option1 = document.createElement("option");
            option1.value = code;
            option1.textContent = currencyName;

            let option2 = document.createElement("option");
            option2.value = code;
            option2.textContent = currencyName;

            fromSelect.appendChild(option1);
            toSelect.appendChild(option2);
        });

        fromSelect.value = "USD";
        toSelect.value = "INR";

    }catch(error){
        document.getElementById("currencyResult").innerText = "Failed to load currencies";
    }
}

async function convertCurrency(){

    let amountInput = document.getElementById("amount");
    let amount = parseFloat(amountInput.value);

    if(isNaN(amount)){
        alert("Enter valid amount");
        return;
    }

    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    try{
        let response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
        let data = await response.json();

        let rate = data.rates[to];
        let result = amount * rate;

        let currencyDisplay = new Intl.DisplayNames(['en'], { type: 'currency' });

        let fromName = currencyDisplay.of(from);
        let toName = currencyDisplay.of(to);

        document.getElementById("currencyResult").innerText =
            amount + " " + fromName +
            " equals " +
            result.toFixed(6) + " " + toName;

    }catch(error){
        document.getElementById("currencyResult").innerText = "Conversion failed";
    }
}

/* ===================== INIT ===================== */

loadCurrencies();