const PRODUCTS = {
  classic: "products/classic.json",
  hazelnut: "products/hazelnut.json"
};

async function startPage() {
  const params = new URLSearchParams(window.location.search);
  const selected = params.get("product") === "hazelnut" ? "hazelnut" : "classic";
  const response = await fetch(PRODUCTS[selected]);
  if (!response.ok) throw new Error("Product information could not be loaded.");
  const product = await response.json();
  renderProduct(product);
  await renderPromotion();
}

function renderProduct(product) {
  document.title = `Daily Brew | ${product.name}`;
  setText("category", product.category);
  setText("name", product.name);
  setText("description", product.description);
  setText("price", `₹${product.price}`);
  setText("mrp", `₹${product.mrp}`);
  setText("save", `${Math.round((1-product.price/product.mrp)*100)}% OFF`);
  setText("pack", product.pack);
  setText("ingredients", product.ingredients);
  setText("serving", product.serving);
  setText("art-flavour", product.shortLabel);

  const benefits = document.getElementById("benefits");
  benefits.replaceChildren(...product.benefits.map((benefit, index) => {
    const card = document.createElement("article");
    card.className = "benefit";
    const heading = document.createElement("b");
    heading.textContent = `0${index+1} / ${benefit.title}`;
    const description = document.createElement("p");
    description.textContent = benefit.description;
    card.append(heading, description);
    return card;
  }));

  const faqList = document.getElementById("faqs");
  faqList.replaceChildren(...product.faqs.map(item => {
    const card = document.createElement("article");
    card.className = "faq-item";
    const question = document.createElement("h3");
    question.textContent = item.question;
    const answer = document.createElement("p");
    answer.textContent = item.answer;
    card.append(question, answer);
    return card;
  }));

  const reviewList = document.getElementById("review-list");
  reviewList.replaceChildren(...product.reviews.map(item => {
    const card = document.createElement("article");
    card.className = "review";
    const name = document.createElement("strong");
    name.textContent = item.name;
    const stars = document.createElement("div");
    stars.className = "stars";
    stars.textContent = "★★★★★";
    const quote = document.createElement("p");
    quote.textContent = item.comment;
    card.append(name, stars, quote);
    return card;
  }));

  document.getElementById("add").addEventListener("click", () => {
    const count = document.getElementById("bag-count");
    count.textContent = Number(count.textContent) + 1;
    setText("cart-message", `${product.name} added to your demo bag.`);
  });
}

async function renderPromotion() {
  const response = await fetch("products/promotion.json");
  if (!response.ok) return;
  const offer = await response.json();
  const today = new Date();
  const start = new Date(`${offer.startDate}T00:00:00`);
  const end = new Date(`${offer.endDate}T23:59:59`);
  const banner = document.getElementById("promo");
  const active = offer.enabled && today >= start && today <= end;
  if (active) {
    banner.textContent = `${offer.message} — use code ${offer.code}`;
    banner.hidden = false;
  } else {
    banner.hidden = true;
  }
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

startPage().catch(error => {
  document.getElementById("name").textContent = "Something went wrong";
  document.getElementById("description").textContent = error.message;
  console.error(error);
});
