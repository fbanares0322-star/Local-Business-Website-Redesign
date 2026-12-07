/* ==========================================================================
   Order Online & Catering page (catering.html) — DEMO ONLY
   --------------------------------------------------------------------------
   How this file is organized:
     1. Settings            – tax rate
     2. Menu data           – every item, its category and price
     3. Page state          – what's in the cart, which filter is on
     4. Page elements       – the HTML parts this code reads or changes
     5. Helper functions    – money formatting, finding an item
     6. Menu                – filter buttons + search box + drawing the cards
     7. Cart & calculator   – add / change / remove, subtotal, tax, total
     8. Checkout            – pickup vs catering toggle, validation, demo confirmation
     9. Event listeners     – connect clicks and typing to the functions above
    10. Start-up            – draw everything once when the page loads

   Nothing here talks to a server. No order is placed and nothing is saved.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Settings ---------- */

  // San Diego sales tax (7.75%). An estimate for the demo; change it here and
  // the "Tax (7.75%)" labels on the page update automatically.
  const TAX_RATE = 0.0775;


  /* ---------- 2. Menu data ---------- */

  // Items and prices come from Trujillo's 2025 SDSU menu and 2025 catering menu.
  //
  // PRICES ARE IN CENTS (1265 means $12.65). Computers can't store some
  // decimals exactly (in JavaScript 0.1 + 0.2 is 0.30000000000000004), so
  // doing the math in whole cents keeps every total exact.
  //
  // Each item has:
  //   id          – a unique name used to find the item (no spaces)
  //   name        – what customers see
  //   category    – must match a filter button's data-category in catering.html
  //   price       – in cents
  //   description – one short line
  //   serves      – (optional) catering serving size
  //   unit        – (optional) shown after the price, e.g. "per person"
  //   minQuantity – (optional) the smallest amount you can order (default 1)
  const MENU_ITEMS = [
    // Burritos (SDSU menu)
    { id: "trujillos-burrito", name: "Trujillo’s Burrito", category: "burritos", price: 1355, description: "The house burrito that carries the shop’s name." },
    { id: "california-burrito", name: "California Burrito", category: "burritos", price: 1350, description: "A San Diego classic." },
    { id: "carne-asada-burrito", name: "Carne Asada Burrito", category: "burritos", price: 1265, description: "Grilled carne asada wrapped in a flour tortilla." },
    { id: "adobada-burrito", name: "Adobada Burrito", category: "burritos", price: 1200, description: "Marinated adobada pork in a flour tortilla." },
    { id: "pollo-asado-burrito", name: "Pollo Asado Burrito", category: "burritos", price: 1220, description: "Grilled pollo asado in a flour tortilla." },
    { id: "carnitas-burrito", name: "Carnitas Burrito", category: "burritos", price: 1200, description: "Carnitas pork in a flour tortilla." },
    { id: "shrimp-burrito", name: "Shrimp Burrito", category: "burritos", price: 1230, description: "Shrimp wrapped in a flour tortilla." },
    { id: "bean-cheese-burrito", name: "Bean & Cheese Burrito", category: "burritos", price: 935, description: "Beans and cheese. Simple and filling." },
    { id: "bacon-breakfast-burrito", name: "Bacon, Fries & Cheese Breakfast Burrito", category: "burritos", price: 1155, description: "Breakfast burrito with eggs, bacon, fries and cheese." },
    { id: "steak-breakfast-burrito", name: "Steak, Fries & Cheese Breakfast Burrito", category: "burritos", price: 1300, description: "Breakfast burrito with eggs, steak, fries and cheese." },

    // Rolled tacos (SDSU menu)
    { id: "rolled-tacos-3", name: "3 Rolled Tacos", category: "rolled-tacos", price: 795, description: "Three crispy rolled tacos." },
    { id: "rolled-tacos-5", name: "5 Rolled Tacos", category: "rolled-tacos", price: 1200, description: "Five crispy rolled tacos for a bigger appetite." },
    { id: "flautas-3", name: "3 Flautas", category: "rolled-tacos", price: 910, description: "Rolled tacos made with flour tortillas." },
    { id: "flautas-5", name: "5 Flautas", category: "rolled-tacos", price: 1245, description: "Five rolled flour-tortilla flautas." },
    { id: "rolled-taco-combo", name: "Combo #8: Two Rolled Tacos & One Beef Taco", category: "rolled-tacos", price: 1350, description: "A combination plate served with rice and beans." },

    // Catering trays (2025 catering menu)
    { id: "carne-asada-tray-25", name: "Carne Asada Meat Tray", category: "catering", price: 14800, serves: "Serves 25", description: "Includes chopped cilantro, onion, hot sauce, and flour and corn tortillas." },
    { id: "carne-asada-tray-50", name: "Carne Asada Meat Tray", category: "catering", price: 27200, serves: "Serves 50", description: "Includes chopped cilantro, onion, hot sauce, and flour and corn tortillas." },
    { id: "pollo-asado-tray-25", name: "Pollo Asado Meat Tray", category: "catering", price: 13900, serves: "Serves 25", description: "Includes chopped cilantro, onion, hot sauce, and flour and corn tortillas." },
    { id: "chicken-fajitas-tray-25", name: "Chicken Fajitas Tray", category: "catering", price: 12400, serves: "Serves 25", description: "Includes chopped cilantro, onion, hot sauce, and flour and corn tortillas." },
    { id: "taquitos-tray-25", name: "Taquitos Appetizer Tray", category: "catering", price: 5500, serves: "Serves 15–20", description: "25 taquitos cut in half (beef, chicken or potato) with guacamole, lettuce, cheese and sour cream." },
    { id: "flautas-tray-25", name: "Flautas Appetizer Tray", category: "catering", price: 6200, serves: "Serves 15–20", description: "25 flour-tortilla flautas cut in half with guacamole, lettuce, cheese and sour cream." },
    { id: "mini-chimis-25", name: "Mini Chimichangas (25)", category: "catering", price: 8700, serves: "25 pieces", description: "Beef, chicken, or bean & cheese, with guacamole, lettuce, cheese and sour cream." },
    { id: "tj-tacos-15", name: "TJ Mini Tacos (15)", category: "catering", price: 5400, serves: "15 mini tacos", description: "With fresh guacamole, cilantro, onion, cheese and sour cream." },
    { id: "rice-tray-25", name: "Rice Tray", category: "catering", price: 5000, serves: "Serves 25", description: "A side tray of rice for the group." },
    { id: "beans-tray-25", name: "Beans Tray", category: "catering", price: 5000, serves: "Serves 25", description: "A side tray of beans for the group." },
    { id: "buffet-package-1", name: "Buffet Package #1", category: "catering", price: 2200, unit: "per person", minQuantity: 10, serves: "10-person minimum", description: "Carne asada, pollo asado, rice, beans, tortillas, cheese, sour cream, guacamole, salsa, chips. Plates and napkins included." },
    { id: "buffet-package-2", name: "Buffet Package #2", category: "catering", price: 2100, unit: "per person", minQuantity: 10, serves: "10-person minimum", description: "Beef and chicken fajitas, rice, beans, tortillas, cheese, sour cream, guacamole, salsa, chips. Plates and napkins included." },

    // Drinks (SDSU menu)
    { id: "soda-small", name: "Fountain Soda (Small)", category: "drinks", price: 360, description: "Coca-Cola, Sprite and more." },
    { id: "soda-medium", name: "Fountain Soda (Medium)", category: "drinks", price: 420, description: "Coca-Cola, Sprite and more." },
    { id: "soda-large", name: "Fountain Soda (Large)", category: "drinks", price: 480, description: "Coca-Cola, Sprite and more." },
    { id: "agua-small", name: "Agua Fresca (Small)", category: "drinks", price: 385, description: "Agua fresca, served cold." },
    { id: "agua-medium", name: "Agua Fresca (Medium)", category: "drinks", price: 450, description: "Agua fresca, served cold." },
    { id: "agua-large", name: "Agua Fresca (Large)", category: "drinks", price: 495, description: "Agua fresca, served cold." },
  ];

  // Friendly names for each category (used on the cards and in search).
  const CATEGORY_LABELS = {
    burritos: "Burritos",
    "rolled-tacos": "Rolled Tacos",
    catering: "Catering Trays",
    drinks: "Drinks",
  };


  /* ---------- 3. Page state ---------- */

  let activeCategory = "all"; // which filter button is on
  let searchText = "";        // what's typed in the search box

  // The cart: item id -> quantity. Example: { "california-burrito": 2 }
  const cart = {};


  /* ---------- 4. Page elements ---------- */

  const menuGrid = document.getElementById("order-grid");
  const resultsCount = document.getElementById("order-results");
  const emptyMenu = document.getElementById("order-empty");
  const searchInput = document.getElementById("order-search");
  const filterButtons = document.querySelectorAll(".filter-button");
  const resetMenuButton = document.getElementById("order-reset");

  const cartTitle = document.getElementById("cart-title");
  const cartList = document.getElementById("cart-list");
  const cartEmptyMessage = document.getElementById("cart-empty");
  const orderBar = document.getElementById("order-bar");

  const checkoutForm = document.getElementById("checkout-form");
  const cateringFields = document.getElementById("catering-fields");
  const eventDateInput = document.getElementById("event-date");
  const guestsInput = document.getElementById("event-guests");
  const checkoutStatus = document.getElementById("checkout-status");
  const confirmation = document.getElementById("order-confirmation");
  const editOrderLink = document.getElementById("edit-order-link");

  // A hidden message area that screen readers read out ("Added ... to your order").
  const announcer = document.createElement("p");
  announcer.className = "sr-only";
  announcer.setAttribute("aria-live", "polite");
  document.body.appendChild(announcer);


  /* ---------- 5. Helper functions ---------- */

  // 1265 -> "$12.65"
  function formatMoney(cents) {
    return (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
  }

  // Finds an item in MENU_ITEMS by its id.
  function findItem(id) {
    return MENU_ITEMS.find((item) => item.id === id);
  }

  // Today's date as "YYYY-MM-DD" in the visitor's own time zone.
  function todayAsText() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
  }

  // "1 item" / "3 items"
  function itemCountText(count) {
    return count === 1 ? "1 item" : `${count} items`;
  }


  /* ---------- 6. Menu: filters, search and cards ---------- */

  // Returns the items that match BOTH the active category and the search text.
  function getVisibleItems() {
    const query = searchText.trim().toLowerCase();

    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const searchableText = `${item.name} ${item.description} ${item.serves || ""} ${CATEGORY_LABELS[item.category]}`.toLowerCase();
      const matchesSearch = searchableText.includes(query);
      return matchesCategory && matchesSearch;
    });
  }

  // Draws the menu cards for the items that match.
  function renderMenu() {
    const items = getVisibleItems();

    menuGrid.innerHTML = items.map((item) => `
      <article class="order-card">
        <p class="order-card-tag">${CATEGORY_LABELS[item.category]}</p>
        <h3>${item.name}</h3>
        ${item.serves ? `<p class="order-card-serves">${item.serves}</p>` : ""}
        <p class="order-card-text">${item.description}</p>
        <div class="order-card-footer">
          <p class="order-card-price">${formatMoney(item.price)}${item.unit ? ` <span>${item.unit}</span>` : ""}</p>
          <button class="order-add" type="button" data-add="${item.id}" aria-label="Add ${item.name}${item.serves ? `, ${item.serves}` : ""} to your order">
            Add <span aria-hidden="true">+</span>
          </button>
        </div>
      </article>
    `).join("");

    // Show the "no matches" message only when nothing matches.
    emptyMenu.hidden = items.length > 0;
    resultsCount.textContent = `Showing ${items.length} of ${MENU_ITEMS.length} items`;
  }

  // Turns one filter button on (and the others off), then redraws the menu.
  function setCategory(category) {
    activeCategory = category;
    filterButtons.forEach((button) => {
      const isActive = button.dataset.category === category;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    renderMenu();
  }


  /* ---------- 7. Cart & calculator ---------- */

  // Adds one of an item. Items with a minimum (buffet packages) start at that minimum.
  function addToCart(id) {
    const item = findItem(id);
    const minimum = item.minQuantity || 1;

    if (cart[id]) {
      cart[id] += 1;
    } else {
      cart[id] = minimum;
    }

    renderCart();
    const { total } = calculateTotals();
    announcer.textContent = `Added ${item.name} to your order. Total is now ${formatMoney(total)}.`;
  }

  // Changes an item's quantity by +1 or -1, never going below its minimum.
  function changeQuantity(id, change) {
    const minimum = findItem(id).minQuantity || 1;
    cart[id] = Math.max(minimum, cart[id] + change);
    renderCart();
  }

  function removeFromCart(id) {
    delete cart[id];
    renderCart();
    announcer.textContent = `Removed ${findItem(id).name} from your order.`;
  }

  // Adds up the cart. Everything is in cents, so the totals are exact.
  function calculateTotals() {
    let subtotal = 0;
    let count = 0;

    Object.keys(cart).forEach((id) => {
      const quantity = cart[id];
      subtotal += findItem(id).price * quantity;
      count += quantity;
    });

    const tax = Math.round(subtotal * TAX_RATE); // rounded to the nearest cent
    const total = subtotal + tax;
    return { count, subtotal, tax, total };
  }

  // Redraws the cart list and every total on the page.
  function renderCart() {
    const ids = Object.keys(cart);

    cartList.innerHTML = ids.map((id) => {
      const item = findItem(id);
      const quantity = cart[id];
      const minimum = item.minQuantity || 1;
      const label = item.serves ? `${item.name} (${item.serves})` : item.name;

      return `
        <li class="cart-line">
          <div class="cart-line-info">
            <p class="cart-line-name">${label}</p>
            <p class="cart-line-price">${formatMoney(item.price)} ${item.unit || "each"}</p>
          </div>
          <p class="cart-line-total">${formatMoney(item.price * quantity)}</p>
          <div class="cart-qty" role="group" aria-label="Quantity of ${label}">
            <button type="button" data-action="decrease" data-id="${id}" aria-label="One fewer ${label}" ${quantity <= minimum ? "disabled" : ""}>−</button>
            <span>${quantity}</span>
            <button type="button" data-action="increase" data-id="${id}" aria-label="One more ${label}">+</button>
          </div>
          <button type="button" class="cart-remove" data-action="remove" data-id="${id}">Remove<span class="sr-only"> ${label}</span></button>
        </li>
      `;
    }).join("");

    cartEmptyMessage.hidden = ids.length > 0;

    // Update every place on the page that shows a total (the cart, the checkout summary, the phone bar).
    const totals = calculateTotals();
    document.querySelectorAll("[data-item-count]").forEach((el) => { el.textContent = itemCountText(totals.count); });
    document.querySelectorAll("[data-subtotal]").forEach((el) => { el.textContent = formatMoney(totals.subtotal); });
    document.querySelectorAll("[data-tax]").forEach((el) => { el.textContent = formatMoney(totals.tax); });
    document.querySelectorAll("[data-total]").forEach((el) => { el.textContent = formatMoney(totals.total); });

    // The phone-only "View order" bar appears once something is in the cart.
    orderBar.hidden = totals.count === 0;
  }


  /* ---------- 8. Checkout ---------- */

  // Shows or hides the event fields depending on the pickup / catering toggle.
  // Hidden fields are also disabled, so they are skipped by keyboard and by validation.
  function updateOrderType() {
    const isCatering = checkoutForm.elements.orderType.value === "catering";
    cateringFields.hidden = !isCatering;
    eventDateInput.disabled = !isCatering;
    guestsInput.disabled = !isCatering;
    if (!isCatering) {
      showError(eventDateInput, "");
      showError(guestsInput, "");
    }
  }

  // Puts a message under a field (or clears it when message is "").
  function showError(input, message) {
    const errorText = input.closest(".field").querySelector(".field-error");
    errorText.textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  // Each check returns an error message, or "" if the field is fine.
  function checkField(input) {
    const value = input.value.trim();

    switch (input.name) {
      case "name":
        return value.length >= 2 ? "" : "Please enter your name.";

      case "phone": {
        let digits = value.replace(/\D/g, ""); // keep only the numbers
        if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
        if (!value) return "Please enter your phone number.";
        return digits.length === 10 ? "" : "Please enter a 10-digit phone number, like (619) 555-0123.";
      }

      case "email":
        if (!value) return "Please enter your email.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? "" : "Please enter a valid email, like you@example.com.";

      case "eventDate":
        if (!value) return "Please choose your event date.";
        // "YYYY-MM-DD" text compares correctly as plain text.
        return value >= todayAsText() ? "" : "Please choose today or a future date.";

      case "guests":
        if (!value) return "Please enter how many people are coming.";
        return /^\d+$/.test(value) && Number(value) >= 1 ? "" : "Please enter a whole number of 1 or more.";

      default:
        return "";
    }
  }

  // Checks the cart and every visible field. Returns true when everything is OK.
  function validateCheckout() {
    const fieldsToCheck = Array.from(checkoutForm.querySelectorAll("input[name]:not([type=radio])"))
      .filter((input) => !input.disabled);

    let firstProblem = null;
    fieldsToCheck.forEach((input) => {
      const message = checkField(input);
      showError(input, message);
      if (message && !firstProblem) firstProblem = input;
    });

    const cartIsEmpty = Object.keys(cart).length === 0;

    if (cartIsEmpty || firstProblem) {
      checkoutStatus.classList.add("error");
      checkoutStatus.textContent = cartIsEmpty
        ? "Your order is empty. Add at least one item from the menu first."
        : "Please fix the highlighted fields.";
      // Send keyboard focus to the first thing that needs fixing.
      (firstProblem || editOrderLink).focus();
      return false;
    }

    checkoutStatus.classList.remove("error");
    checkoutStatus.textContent = "";
    return true;
  }

  // Shows a summary of the demo order in place of the form.
  function showConfirmation() {
    const data = new FormData(checkoutForm);
    const isCatering = data.get("orderType") === "catering";
    const totals = calculateTotals();

    const itemLines = Object.keys(cart).map((id) => {
      const item = findItem(id);
      const label = item.serves ? `${item.name} (${item.serves})` : item.name;
      return `<li><span>${cart[id]} × ${label}</span><span>${formatMoney(item.price * cart[id])}</span></li>`;
    }).join("");

    // The date is shown like "Saturday, December 19, 2026".
    const eventDateText = isCatering
      ? new Date(`${data.get("eventDate")}T12:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })
      : "";

    confirmation.innerHTML = `
      <span class="order-confirmation-mark" aria-hidden="true">✳</span>
      <h3>Demo order complete!</h3>
      <p>This was a demo, so <strong>no order was placed, nothing was charged, and nothing was sent to Trujillo’s.</strong> Here’s what your order would have looked like:</p>
      <dl class="order-confirmation-details">
        <div><dt>Order type</dt><dd>${isCatering ? "Catering event" : "Pickup"}</dd></div>
        ${isCatering ? `<div><dt>Event date</dt><dd>${eventDateText}</dd></div><div><dt>People</dt><dd>${data.get("guests")}</dd></div>` : ""}
      </dl>
      <ul class="order-confirmation-items">${itemLines}</ul>
      <dl class="order-totals">
        <div><dt>Subtotal</dt><dd>${formatMoney(totals.subtotal)}</dd></div>
        <div><dt>Tax (${(TAX_RATE * 100).toFixed(2)}%)</dt><dd>${formatMoney(totals.tax)}</dd></div>
        <div class="order-total-row"><dt>Total</dt><dd>${formatMoney(totals.total)}</dd></div>
      </dl>
      <button class="button button-dark" type="button" id="start-over">Start a new order</button>
    `;

    checkoutForm.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  }

  // Empties the cart and brings the form back.
  function startOver() {
    Object.keys(cart).forEach((id) => { delete cart[id]; });
    checkoutForm.reset();
    checkoutForm.querySelectorAll("[aria-invalid]").forEach((input) => showError(input, ""));
    updateOrderType();
    renderCart();
    confirmation.hidden = true;
    checkoutForm.hidden = false;
    document.getElementById("order").scrollIntoView();
    searchInput.focus({ preventScroll: true });
  }


  /* ---------- 9. Event listeners ---------- */

  // Category buttons
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => setCategory(button.dataset.category));
  });

  // Search box: filter as you type
  searchInput.addEventListener("input", () => {
    searchText = searchInput.value;
    renderMenu();
  });

  // "Show the whole menu" button inside the no-results message
  resetMenuButton.addEventListener("click", () => {
    searchInput.value = "";
    searchText = "";
    setCategory("all");
    searchInput.focus();
  });

  // Hero link "See catering trays" switches the filter to catering trays
  document.querySelectorAll("[data-show-category]").forEach((link) => {
    link.addEventListener("click", () => setCategory(link.dataset.showCategory));
  });

  // "Add" buttons. One listener on the whole grid handles every card's button.
  menuGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });

  // + / − / Remove buttons in the cart
  cartList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const { action, id } = button.dataset;
    if (action === "increase") changeQuantity(id, 1);
    if (action === "decrease") changeQuantity(id, -1);
    if (action === "remove") removeFromCart(id);

    // The cart was redrawn, so put keyboard focus back on the same button
    // (or on the cart heading if that item was removed).
    const sameButton = cartList.querySelector(`button[data-action="${action}"][data-id="${id}"]:not(:disabled)`);
    const anyButtonForItem = cartList.querySelector(`button[data-id="${id}"]:not(:disabled)`);
    (sameButton || anyButtonForItem || cartTitle).focus();
  });

  // Pickup / catering toggle
  checkoutForm.querySelectorAll('input[name="orderType"]').forEach((radio) => {
    radio.addEventListener("change", updateOrderType);
  });

  // Clear a field's error as soon as it's fixed
  checkoutForm.addEventListener("input", (event) => {
    const input = event.target;
    if (input.hasAttribute("aria-invalid") && checkField(input) === "") showError(input, "");
  });

  // Submit: validate, then show the demo confirmation
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the browser from reloading the page
    if (validateCheckout()) showConfirmation();
  });

  // "Start a new order" button (it's created by showConfirmation, so listen on its parent)
  confirmation.addEventListener("click", (event) => {
    if (event.target.closest("#start-over")) startOver();
  });


  /* ---------- 10. Start-up ---------- */

  document.querySelectorAll("[data-tax-label]").forEach((el) => {
    el.textContent = `Tax (${(TAX_RATE * 100).toFixed(2)}%)`;
  });
  eventDateInput.min = todayAsText(); // the date picker greys out past days
  updateOrderType();
  renderMenu();
  renderCart();
});
