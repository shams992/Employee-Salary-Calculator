// Arrow Function
const addBonus = (salary) => salary + (salary * 10 / 100);

const calculateSalary = () => {

    let salary = Number(document.getElementById("salary").value);

    if (salary <= 0 || isNaN(salary)) {
        document.getElementById("result").innerHTML =
            "Please enter a valid salary.";
        return;
    }

    let finalSalary = addBonus(salary);

    document.getElementById("result").innerHTML = `
        Original Salary: Rs. ${salary}<br>
        Bonus (10%): Rs. ${salary * 0.10}<br>
        Final Salary: <strong>Rs. ${finalSalary}</strong>
    `;
};