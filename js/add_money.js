var  mobile = 0123456789;
var pin = 1234;
const balance = parseInt(document.getElementById('balence').innerText);




function logout(params) {
        window.location.href='./index.html'

    
}



function divClick(e) {
    var divs = ['add_money', 'cash_out', 'transfer_money', 'get_bonus', 'pay_bill', 'transactions'];

    for (let index = 0; index < divs.length; index++) {
        const el = divs[index];
        document.getElementById(el).style.border = 'none';
        document.getElementById(el + '_sec').style.display = 'none';



    }

    document.getElementById(e.id).style.border = '1px solid blue'

    document.getElementById(e.id + '_sec').style.display = 'block'
}





// calculation function 


function calculation(pinId, amountId, calc) {

    const pinValue = parseInt(document.getElementById(pinId).value)
    const amount = parseInt(document.getElementById(amountId).value)


    if (pinValue != pin) {
        alert('Enter valid pin number')
        // console.log(pinValue)
        return;
    }
    if (!amount) {
        alert('Enter valid amunt')
        return;
    }
    if (calc == 'add') {
        document.getElementById('balence').innerText = balance + amount;

    } else {
        document.getElementById('balence').innerText = balance - amount;

    }




}



function getBonus(id) {
    const cuponNumbers = [20, 50];
    const cupon = parseInt(document.getElementById(id).value)

    for (let index = 0; index < cuponNumbers.length; index++) {
        const element = cuponNumbers[index];
        if (element == cupon) {
            document.getElementById('balence').innerText = balance + cupon;

            return;
        }
    }

    alert('your cupon is invalid')
}











