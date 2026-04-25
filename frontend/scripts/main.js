const providers = [
  {
    id: 1,
    name: "Ramesh Mali",
    category: "farming",
    price: 1200,
    rating: 4.8,
    location: "Rajapur",
    availability: "Today",
    contact: "+91 98765 43210",
    description: "Tractor and ploughing service with pest-control support.",
  },
  {
    id: 2,
    name: "Sita Devi",
    category: "labour",
    price: 450,
    rating: 4.6,
    location: "Rajapur",
    availability: "2 days",
    contact: "+91 91234 56789",
    description: "Daily wage help for farm work and household chores.",
  },
  {
    id: 3,
    name: "Anil Transport",
    category: "transport",
    price: 1100,
    rating: 4.7,
    location: "Rajapur",
    availability: "Today",
    contact: "+91 99876 54321",
    description: "Local goods transport with small truck and reliable timing.",
  },
  {
    id: 4,
    name: "Meena Contractor",
    category: "contractor",
    price: 1700,
    rating: 4.5,
    location: "Rajapur",
    availability: "3 days",
    contact: "+91 90123 45678",
    description: "House repair, construction and maintenance service.",
  },
];

const providerList = document.getElementById("providerList");
const categorySelect = document.getElementById("categorySelect");
const areaInput = document.getElementById("areaInput");
const searchButton = document.getElementById("searchButton");
const bookingModal = document.getElementById("bookingModal");
const bookingDescription = document.getElementById("bookingDescription");
const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const providerForm = document.getElementById("providerForm");
const providerMessage = document.getElementById("providerMessage");
let selectedProvider = null;

function formatCurrency(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function createProviderCard(provider) {
  const card = document.createElement("article");
  card.className = "provider-card";

  const head = document.createElement("div");
  head.className = "provider-head";
  head.innerHTML = `<h3>${provider.name}</h3><strong>${formatCurrency(provider.price)}</strong>`;

  const meta = document.createElement("div");
  meta.className = "provider-meta";
  meta.innerHTML = `
    <div><strong>Category:</strong> ${provider.category}</div>
    <div><strong>Rating:</strong> ${provider.rating} ⭐</div>
    <div><strong>Location:</strong> ${provider.location}</div>
    <div><strong>Available:</strong> ${provider.availability}</div>
    <div>${provider.description}</div>
  `;

  const actions = document.createElement("div");
  actions.className = "provider-actions-row";
  const contactButton = document.createElement("button");
  contactButton.textContent = "Contact";
  contactButton.addEventListener("click", () => {
    window.alert(`Contact ${provider.name} at ${provider.contact}`);
  });

  const bookButton = document.createElement("button");
  bookButton.textContent = "Book";
  bookButton.addEventListener("click", () => openBookingModal(provider));

  actions.appendChild(contactButton);
  actions.appendChild(bookButton);

  card.append(head, meta, actions);
  return card;
}

function renderProviders() {
  providerList.innerHTML = "";
  const selectedCategory = categorySelect.value;
  const area = areaInput.value.trim().toLowerCase();

  const filtered = providers.filter((provider) => {
    const matchesCategory = selectedCategory === "all" || provider.category === selectedCategory;
    const matchesArea = !area || provider.location.toLowerCase().includes(area);
    return matchesCategory && matchesArea;
  });

  if (filtered.length === 0) {
    providerList.innerHTML = "<p>No providers found. Try a different category or location.</p>";
    return;
  }

  filtered.forEach((provider) => {
    const card = createProviderCard(provider);
    providerList.appendChild(card);
  });
}

function openBookingModal(provider) {
  selectedProvider = provider;
  bookingDescription.textContent = `Send a booking request to ${provider.name}, a trusted ${provider.category} provider in ${provider.location}.`;
  bookingMessage.textContent = "";
  bookingForm.reset();
  bookingModal.classList.remove("hidden");
}

function closeBookingModal() {
  bookingModal.classList.add("hidden");
  selectedProvider = null;
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal-item").forEach((element) => observer.observe(element));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProviders();
  revealOnScroll();
});

bookingModal.querySelector(".close-button").addEventListener("click", closeBookingModal);
bookingModal.addEventListener("click", (event) => {
  if (event.target === bookingModal) {
    closeBookingModal();
  }
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedProvider) return;

  const name = document.getElementById("customerName").value.trim();
  const date = document.getElementById("workDate").value;

  bookingMessage.textContent = `Thank you ${name}! Your booking request for ${selectedProvider.name} on ${date} has been sent. The provider will contact you shortly.`;
  bookingForm.reset();
});

providerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const newProvider = {
    id: providers.length + 1,
    name: document.getElementById("providerName").value.trim(),
    category: document.getElementById("providerCategory").value,
    price: Number(document.getElementById("providerPrice").value),
    rating: 4.3,
    location: document.getElementById("providerLocation").value.trim(),
    availability: "Available",
    contact: document.getElementById("providerContact").value.trim(),
    description: "Newly registered provider awaiting verification.",
  };

  providers.push(newProvider);
  providerMessage.textContent = `${newProvider.name} has been registered. Your profile will appear in search results after verification.`;
  providerForm.reset();
  renderProviders();
});

searchButton.addEventListener("click", renderProviders);
