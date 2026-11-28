const inputSalary = document.querySelector("#salaryInput");
const inputExpenses = document.querySelector("#expensesInput");
const buttonCalc = document.querySelector("#calcBtn");
const resultText = document.querySelector("#resultText");
const infoRate = document.querySelector("#rateInfo");

let rates = null;
const getCurrencyRates = async() =>{
    const response = await fetch('https://open.er-api.com/v6/latest/USD');
    const data = await response.json();
    rates = data.rates;
    infoRate.textContent = `1 USD = ${rates.AMD.toFixed(2)} AMD/ ${rates.RUB.toFixed(2)} RUB`;

}

getCurrencyRates();
buttonCalc.addEventListener('click', () => 
    {
        const salary = Number(inputSalary.value);
        const expense = Number(inputExpenses.value);
        const result = salary - expense;
        resultText.textContent = `Left ${result}`;
        if(result >= 500000)
        {
            resultText.style.color = "lightgreen";
        }
        else{
            resultText.style.color = "salmon";
        }
        if(!rates)
            return;
        let leftAMD = salary - expense;
        let leftUSD = leftAMD / rates.AMD;
        let leftRUB = leftUSD * rates.RUB;
        infoRate.textContent = `${leftUSD.toFixed(2)} USD/ ${leftAMD} AMD/ ${leftRUB.toFixed(0)} RUB`;
    })

