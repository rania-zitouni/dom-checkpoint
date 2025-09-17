// Cart interactions: quantity adjust, delete, like, and total calculation

(function () {
  function parsePrice(text) {
    const numeric = Number(text.replace(/[^0-9.-]+/g, ""));
    return isNaN(numeric) ? 0 : numeric;
  }

  function updateTotal() {
    const productBodies = document.querySelectorAll(
      ".list-products .card .card-body"
    );
    let sum = 0;
    productBodies.forEach((body) => {
      const unitPriceEl = body.querySelector(".unit-price");
      const quantityEl = body.querySelector(".quantity");
      if (!unitPriceEl || !quantityEl) return;
      const unitPrice = parsePrice(unitPriceEl.textContent || "0");
      const quantity = Number(quantityEl.textContent || "0");
      if (!isNaN(unitPrice) && !isNaN(quantity)) {
        sum += unitPrice * quantity;
      }
    });
    const totalEl = document.querySelector(".total");
    if (totalEl) totalEl.textContent = ` ${sum} $ `;
  }

  function adjustQuantity(iconEl, delta) {
    const innerCardBody = iconEl.closest(".card-body");
    if (!innerCardBody) return;
    const quantityEl = innerCardBody.querySelector(".quantity");
    if (!quantityEl) return;
    const current = Number(quantityEl.textContent || "0");
    const next = Math.max(0, current + delta);
    quantityEl.textContent = String(next);
    updateTotal();
  }

  function removeProduct(iconEl) {
    // icon -> inner .card-body -> .card -> outer .card-body (product container)
    const innerCardBody = iconEl.closest(".card-body");
    if (!innerCardBody) return;
    const card = innerCardBody.parentElement; // .card
    if (!card) return;
    const productContainer = card.parentElement; // outer .card-body
    if (productContainer && productContainer.parentElement) {
      productContainer.parentElement.removeChild(productContainer);
      updateTotal();
    }
  }

  function toggleLike(iconEl) {
    iconEl.classList.toggle("liked");
  }

  document.addEventListener("click", function (event) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.classList.contains("fa-plus-circle")) {
      adjustQuantity(target, 1);
      return;
    }

    if (target.classList.contains("fa-minus-circle")) {
      adjustQuantity(target, -1);
      return;
    }

    if (target.classList.contains("fa-trash-alt")) {
      removeProduct(target);
      return;
    }

    if (target.classList.contains("fa-heart")) {
      toggleLike(target);
      return;
    }
  });

  // Initialize total on load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateTotal);
  } else {
    updateTotal();
  }
})();


