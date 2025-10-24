const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const place = document.getElementById('place').value;
  const hotel = document.getElementById('hotelSelect').value;
  const date = document.getElementById('date').value;
  const budget = document.getElementById('budget').value;

  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Phone:", phone);
  console.log("Place:", place);
  console.log("Hotel:", hotel);
  console.log("Date:", date);
  console.log("Budget:", budget);

  alert("Booking details submitted successfully!");
  form.reset();
});