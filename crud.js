let registrations = [];

const ownerInput = document.getElementById("owner");
const phoneInput = document.getElementById("phone");
const petInput = document.getElementById("pet");
const registrationList = document.getElementById("registrationList");
const form = document.getElementById("registrationForm");


form.addEventListener("submit", (e) => {

e.preventDefault();

const owner = ownerInput.value.trim();
const phone = phoneInput.value.trim();
const pet = petInput.value;

if (!owner || !phone || !pet) {
alert("Please fill all fields!");
return;
}

const registration = {
id: Date.now(),
owner,
phone,
pet
};

registrations.push(registration);

renderRegistrations();

form.reset();

});


function renderRegistrations() {

registrationList.innerHTML = "";

registrations.forEach((registration) => {

const div = document.createElement("div");

div.className = "card";

div.innerHTML = `
<h3>${registration.owner}</h3>
<p><strong>Phone:</strong> ${registration.phone}</p>
<p><strong>Preferred Pet:</strong> ${registration.pet}</p>

<button onclick="editRegistration(${registration.id})">Edit</button>

<button onclick="deleteRegistration(${registration.id})">Delete</button>
`;

registrationList.appendChild(div);

});

}


function editRegistration(id) {

const registration = registrations.find((r) => r.id === id);

if (registration) {

ownerInput.value = registration.owner;
phoneInput.value = registration.phone;
petInput.value = registration.pet;

registrations = registrations.filter((r) => r.id !== id);

renderRegistrations();

}

}

function deleteRegistration(id) {

registrations = registrations.filter((r) => r.id !== id);

renderRegistrations();

}