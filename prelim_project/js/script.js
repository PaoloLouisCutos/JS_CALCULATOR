function calcSum() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let num3 = Number(document.getElementById("num3").value);

    let sum = num1 + num2 + num3;

    document.getElementById("answer").textContent = "Result: " + sum;
}

function ClearFields() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("num3").value = "";
    document.getElementById("answer").textContent = "Result";
}