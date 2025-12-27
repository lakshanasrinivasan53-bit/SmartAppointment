// Dummy slots (replace with backend API later)
dateInput.addEventListener("change", () => {
  fetch(`http://localhost:5000/api/slots/${dateInput.value}`)
    .then(res => res.json())
    .then(data => {
      slotSelect.innerHTML = "";
      data.forEach(slot => {
        const opt = document.createElement("option");
        opt.textContent = slot.time;
        slotSelect.appendChild(opt);
      });
    });
});
// Load slots when date selected
dateInput.addEventListener("change", () => {
  slotSelect.innerHTML = "";
  slots.forEach(time => {
    const opt = document.createElement("option");
    opt.textContent = time;
    slotSelect.appendChild(opt);
  });
});

// Booking confirmation
bookBtn.addEventListener("click", () => {
  if(!dateInput.value || !slotSelect.value || !nameInput.value){
    message.textContent = "Please fill all fields.";
    message.style.color = "red";
    return;
  }

  message.textContent = "Appointment Booked Successfully ✔";
  message.style.color = "green";

  // TODO: Send data to backend
  // fetch("http://localhost:5000/book", {...})
});
