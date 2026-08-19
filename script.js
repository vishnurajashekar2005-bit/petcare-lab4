async function registerUser() {
  let data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
    dob: document.getElementById("dob").value,
    phone: document.getElementById("phone").value,
    pet: document.getElementById("pet").value,
    photo: document.getElementById("photo").value,
    address: document.getElementById("address").value
  };

  let response = await fetch("http://localhost:3001/registrations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  let result = await response.json();

  document.getElementById("result").innerHTML = "Registration successful";
}

async function getRegistrations() {
  let response = await fetch("http://localhost:3001/registrations");
  let data = await response.json();

  let result = document.getElementById("result");
  result.innerHTML = "";

  data.forEach(function(registration) {
    result.innerHTML += `
      <p>
        Name: ${registration.name}<br>
        Email: ${registration.email}<br>
        Pet: ${registration.pet}<br>
        Phone: ${registration.phone}<br>
        <button onclick="deleteRegistration('${registration._id}')">Delete</button>
        <button onclick="editRegistration('${registration._id}')">Edit</button>
      </p>
      <hr>
    `;
  });
}

async function deleteRegistration(id) {
  await fetch("http://localhost:3001/registrations/" + id, {
    method: "DELETE"
  });

  getRegistrations();
}

async function editRegistration(id) {
  let name = prompt("Enter new name:");
  let email = prompt("Enter new email:");
  let pet = prompt("Enter new pet:");

  let data = {
    name: name,
    email: email,
    pet: pet
  };

  await fetch("http://localhost:3001/registrations/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  getRegistrations();
}