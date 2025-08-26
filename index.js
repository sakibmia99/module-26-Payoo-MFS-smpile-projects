document.getElementById('loginBtn').addEventListener('click', function (e) {
    e.preventDefault()
    
    const mobileNumber = 01717145831;
    const pinNumber = 1234;
    const mobileNumberValue = document.getElementById('MobileNumber').value
    const mobileNumberValueconverted = parseInt(mobileNumberValue);
    const pinNumberValue = document.getElementById('PinNumber').value
    const pinNumberValueconverted = parseInt(pinNumberValue);
    console.log(mobileNumberValueconverted, pinNumberValueconverted)

    if (mobileNumberValueconverted === mobileNumber && pinNumberValueconverted === pinNumber) {
        window.location.href = "./homePage.html"
    }
    else {
        alert('Invalid credentials');
    }
});