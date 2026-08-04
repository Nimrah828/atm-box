let balance = 5000;

// Step 3: Deposit Function
function deposit() {
    const amountInput = document.getElementById("amountInput");
    const outputDiv = document.getElementById("output");
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        outputDiv.innerHTML = "Please enter a valid amount.";
        return;
    }

    balance += amount;
    outputDiv.innerHTML = `Amount Deposited: ${amount}<br>Current Balance: ${balance}`;
}

// Step 4: Withdraw Function
function withdraw() {
    const amountInput = document.getElementById("amountInput");
    const outputDiv = document.getElementById("output");
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        outputDiv.innerHTML = "Please enter a valid amount.";
        return;
    }

    if (amount > balance) {
        outputDiv.innerHTML = "Insufficient Balance!";
    } else {
        balance -= amount;
        outputDiv.innerHTML = `Amount Withdrawn: ${amount}<br>Current Balance: ${balance}`;
    }
}

// Step 5: Check Balance
function checkBalance() {
    const outputDiv = document.getElementById("output");
    outputDiv.innerHTML = `Current Balance: ${balance}`;
}

// Step 6: Clear Button
function clearFields() {
    document.getElementById("amountInput").value = "";
    document.getElementById("output").innerHTML = "";
}
