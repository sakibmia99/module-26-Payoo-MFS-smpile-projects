const validpin = 1234;
document.getElementById('withdraw-btn').addEventListener('click', function (e) {
    e.preventDefault()

    const agentNumber = document.getElementById('Agent-Number').value
    const amountWithdraw = parseInt(document.getElementById('amount-Withdraw').value)
    const pinNumber = parseInt(document.getElementById('add-pin').value)

    const availableBalance = parseInt(document.getElementById('available-balance').innerText)

    if (typeof amountWithdraw.value !== "number") {
        return alert('Plz write the number in the amount.');
    }



    if (agentNumber.length <= 11) {
        alert('Please provide valid account number')
        return;

    }

    if (pinNumber != validpin) {
        alert('Please provide valid pin number')
        return;
    }


    const totalAvailableBalance = availableBalance - amountWithdraw;
    document.getElementById('available-balance').innerText = totalAvailableBalance
})