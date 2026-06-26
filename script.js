function calculateEMI() {

    let P = parseFloat(document.getElementById("amount").value);
    let annualRate = parseFloat(document.getElementById("rate").value);
    let N = parseInt(document.getElementById("time").value);

    if (isNaN(P) || isNaN(annualRate) || isNaN(N)) {
        alert("Please fill all the fields.");
        return;
    }

    if (P <= 0 || annualRate <= 0 || N <= 0) {
        alert("Values must be greater than zero.");
        return;
    }

    let R = annualRate / 12 / 100;

    let EMI =
        (P * R * Math.pow(1 + R, N)) /
        (Math.pow(1 + R, N) - 1);

    let totalPayment = EMI * N;

    let totalInterest = totalPayment - P;

    document.getElementById("emi").innerHTML =
        "₹ " + EMI.toFixed(2);

    document.getElementById("interest").innerHTML =
        "₹ " + totalInterest.toFixed(2);

    document.getElementById("total").innerHTML =
        "₹ " + totalPayment.toFixed(2);

}

function resetCalculator() {

    document.getElementById("amount").value = "";
    document.getElementById("rate").value = "";
    document.getElementById("time").value = "";

    document.getElementById("emi").innerHTML = "₹ 0.00";
    document.getElementById("interest").innerHTML = "₹ 0.00";
    document.getElementById("total").innerHTML = "₹ 0.00";

}