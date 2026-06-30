function calcSum() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;

    const n1 = parseInt(num1);
    const n2 = parseInt(num2);

    const sum = n1 + n2;

    document.getElementById('answer').textContent = sum;
}

function clear() {
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
    document.getElementById('answer').textContent = "";
}