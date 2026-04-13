

var mobile = 0123456789;
var pin = 1234;






// Log in button function 
document.getElementById('loginBtn').addEventListener('click', function (e) {

    const mobileValue = document.getElementById('mobile').value;
    const mobileValueNumber = parseInt(mobileValue);
    const pinValue = document.getElementById('pin_number').value;
    const pinValueNumber = parseInt(pinValue);

    if (mobileValueNumber === mobile && pinValueNumber === pin) {
        window.location.href = '../home.html'

    } else {
        alert('invalid credentials')
    }

})


// get help function 

function getHelp(e) {
    document.getElementById('help_div').style.display = 'block';    

document.getElementById('show_mobile').innerText = mobile;
document.getElementById('show_pin').innerText = pin;
    
}
