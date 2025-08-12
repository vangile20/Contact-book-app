let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

function renderContacts(filter = "") {
  const list = document.getElementById("contactList");
  list.innerHTML = "";

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  filteredContacts.forEach((contact, index) => {
    const card = document.createElement("div");
    card.className = "contact-card";
    card.innerHTML = `
      <h3>${contact.name}</h3>
      <p>📞 ${contact.phone}</p>
      ${contact.email ? `<p>✉️ ${contact.email}</p>` : ""}
      ${contact.address ? `<p>🏠 ${contact.address}</p>` : ""}
      <div class="actions">
        <button onclick="editContact(${index})">Edit</button>
        <button onclick="deleteContact(${index})">Delete</button>
      </div>
    `;
    list.appendChild(card);
  });
}

function toggleForm() {
  document.getElementById("formContainer").classList.toggle("hidden");
  document.getElementById("editFormContainer").classList.add("hidden");
}

function editContact(index) {
  const contact = contacts[index];
  document.getElementById("editName").value = contact.name;
  document.getElementById("editPhone").value = contact.phone;
  document.getElementById("editEmail").value = contact.email || "";
  document.getElementById("editAddress").value = contact.address || "";
  document.getElementById("editIndex").value = index;

  document.getElementById("editFormContainer").classList.remove("hidden");
  document.getElementById("formContainer").classList.add("hidden");
}

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();

  if (name && phone) {
    contacts.push({ name, phone, email, address });
    localStorage.setItem("contacts", JSON.stringify(contacts));
    renderContacts();
    this.reset();
    toggleForm();
  }
});

document.getElementById("editContactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const index = document.getElementById("editIndex").value;
  const name = document.getElementById("editName").value.trim();
  const phone = document.getElementById("editPhone").value.trim();
  const email = document.getElementById("editEmail").value.trim();
  const address = document.getElementById("editAddress").value.trim();

  if (name && phone) {
    contacts[index] = { name, phone, email, address };
    localStorage.setItem("contacts", JSON.stringify(contacts));
    renderContacts();
    this.reset();
    document.getElementById("editFormContainer").classList.add("hidden");
  }
});

function deleteContact(index) {
  if (confirm("Are you sure you want to delete this contact?")) {
    contacts.splice(index, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    renderContacts();
  }
}

document.getElementById("searchInput").addEventListener("input", function () {
  renderContacts(this.value);
});

renderContacts();
