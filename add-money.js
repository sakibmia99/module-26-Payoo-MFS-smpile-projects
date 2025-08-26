const validpin = 1234;

document.getElementById('add-money-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const bank = document.getElementById('bank').value
    const accountNumber = document.getElementById('account-number').value
    const amount = parseInt(document.getElementById('add-amount').value)
    const pinNumber = parseInt(document.getElementById('add-pin').value)
    // console.log(bank, accountNumber, amount, pinNumber)

    const availableBalance = parseInt(document.getElementById('available-balance').innerText)
    // console.log(availableBalance)
    if (typeof amount.value !== "number") {
        return alert('Plz write the number in the amount.');
    }

    if (accountNumber.length < 11) {
        alert('Please provide valid account number')
        return;
    }
    if (pinNumber != validpin) {
        alert('Please provide valid pin number')
        return;
    }
    const totalAvailableBalance = availableBalance + amount;
    document.getElementById('available-balance').innerText = totalAvailableBalance
})



