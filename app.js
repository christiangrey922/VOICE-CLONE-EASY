const catalog = {
  api: [
    {
      name: "Starter",
      credits: "50K Credits",
      price: "$7",
      period: "/ month",
      features: ["50,000 API credits", "Monthly package", "Ideal for testing & small projects"],
      featured: false
    },
    {
      name: "Growth",
      credits: "500K Credits",
      price: "$65",
      period: "/ month",
      features: ["500,000 API credits", "Monthly package", "For growing voice applications"],
      featured: true
    },
    {
      name: "Scale",
      credits: "1,000,000 Credits",
      price: "$120",
      period: "/ month",
      features: ["1,000,000 API credits", "Monthly package", "For higher-volume workloads"],
      featured: false
    }
  ],
  accounts: [
    {
      provider: "ElevenLabs",
      name: "ElevenLabs Pro Plan",
      price: "$499",
      period: "/ year",
      features: ["Annual plan", "Premium account option", "Availability confirmed before order"]
    },
    {
      provider: "Deepgram",
      name: "Deepgram Account",
      price: "$99",
      period: "",
      features: ["Account option", "Up to $200 credit where eligible", "Eligibility confirmed before order"]
    }
  ]
};

const apiRoot = document.getElementById("api-products");
catalog.api.forEach((p) => {
  const card = document.createElement("article");
  card.className = `price-card${p.featured ? " featured" : ""}`;
  card.innerHTML = `
    ${p.featured ? '<span class="badge">MOST POPULAR</span>' : ""}
    <div class="product-kicker">${p.name}</div>
    <div class="credit">${p.credits}</div>
    <div class="price">${p.price} <small>${p.period}</small></div>
    <ul>${p.features.map(x => `<li>${x}</li>`).join("")}</ul>
    <a class="button button-secondary card-button" href="#contact" data-plan="${p.credits}">Choose plan</a>
  `;
  apiRoot.appendChild(card);
});

const accountRoot = document.getElementById("account-products");
catalog.accounts.forEach((p) => {
  const card = document.createElement("article");
  card.className = "account-card";
  card.innerHTML = `
    <div class="product-kicker">${p.provider}</div>
    <h3>${p.name}</h3>
    <div class="price">${p.price} <small>${p.period}</small></div>
    <ul>${p.features.map(x => `<li>${x}</li>`).join("")}</ul>
    <a class="button button-secondary card-button" href="#contact" data-plan="${p.name}">Request this plan</a>
  `;
  accountRoot.appendChild(card);
});

document.querySelectorAll("[data-plan]").forEach(btn => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.plan;
    const email = document.getElementById("email-link");
    const subject = encodeURIComponent(`Order request: ${selected}`);
    const body = encodeURIComponent(`Hello,\n\nI would like to request: ${selected}\n\nPlease send availability and order details.`);
    email.href = `mailto:sales@example.com?subject=${subject}&body=${body}`;
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
