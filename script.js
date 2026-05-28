let selectedAmount = 0;

function showQR(amount) {
  selectedAmount = amount;

  const membershipForm =
    document.getElementById('membershipForm');

  membershipForm.style.display = 'flex';

  membershipForm.scrollIntoView({
    behavior: 'smooth'
  });
}

function proceedPayment() {
  const name =
    document.getElementById('name').value;

  const email =
    document.getElementById('email').value;

  const phone =
    document.getElementById('phone').value;
    console.log(name,email,phone);

  if (!name || !email || !phone) {
    alert('Please fill all details');
    return;
  }

  const paymentBox =
    document.getElementById('paymentBox');

  const qrImage =
    document.getElementById('qrImage');

  const amountText =
    document.getElementById('amountText');

  amountText.innerText =
    'Amount: ₹' + selectedAmount;

  qrImage.src =
    `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=gymowner@upi&pn=PowerFitGym&am=${selectedAmount}&cu=INR`;

  paymentBox.style.display = 'block';

  paymentBox.scrollIntoView({
    behavior: 'smooth'
  });
  console.log({
    name,
    email,
    phone,
    amount: selectedAmount
  });
  fetch('http://localhost:3000/member/add', {
    method:'POST',
    headers: {
      'Content-Type':'application/json'
    },
    body: JSON.stringify({
      name,
      email,
      phone,
      amount: selectedAmount
    })
  })
  .then(response => response.json())
  .then(data => {
    console.log(data);
    alert('Member saved successfully')
  })
  .catch(error => {
    console.log(error);
  });
}