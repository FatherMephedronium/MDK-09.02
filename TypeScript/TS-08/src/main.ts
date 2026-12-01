interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  featured: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  electronics: "Электроника",
  books: "Книги",
  food: "Продукты",
};

function getElement<T extends HTMLElement>(
  selector: string,
  ctor: { new (): T },
): T | null {
  const el = document.querySelector(selector);
  if (el instanceof ctor) return el;
  console.warn(`Элемент не найден или имеет неверный тип: ${selector}`);
  return null;
}

const form = getElement("#product-form", HTMLFormElement);
const nameInput = getElement("#name", HTMLInputElement);
const categorySelect = getElement("#category", HTMLSelectElement);
const priceInput = getElement("#price", HTMLInputElement);
const quantityInput = getElement("#quantity", HTMLInputElement);
const featuredInput = getElement("#featured", HTMLInputElement);

const submitBtn = getElement("#submit-btn", HTMLButtonElement);
const cancelEditBtn = getElement("#cancel-edit", HTMLButtonElement);

const filterSelect = getElement("#filter-category", HTMLSelectElement);
const productsList = getElement("#products", HTMLUListElement);
const counterEl = getElement("#counter", HTMLElement);
const totalEl = getElement("#total", HTMLElement);

const products: Product[] = [];
let nextId = 1;
let editingId: number | null = null;

interface ProductDraft {
  name: string;
  category: string;
  price: number;
  quantity: number;
  featured: boolean;
}

function parseDraft(): ProductDraft | null {
  if (!nameInput || !categorySelect || !priceInput || !quantityInput || !featuredInput) {
    return null;
  }

  const name = nameInput.value.trim();
  const category = categorySelect.value;
  const price = priceInput.valueAsNumber;
  const quantity = quantityInput.valueAsNumber;
  const featured = featuredInput.checked;

  if (name.length === 0) {
    nameInput.focus();
    return null;
  }
  if (category === "" || !(category in CATEGORY_LABELS)) {
    categorySelect.focus();
    return null;
  }
  if (!Number.isFinite(price) || price <= 0) {
    priceInput.focus();
    return null;
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    quantityInput.focus();
    return null;
  }

  return { name, category, price, quantity, featured };
}

function getVisibleProducts(): Product[] {
  const filter = filterSelect?.value ?? "all";
  return filter === "all"
    ? products
    : products.filter((p) => p.category === filter);
}

function render(): void {
  if (!productsList || !counterEl || !totalEl) return;

  productsList.replaceChildren();

  const visible = getVisibleProducts();

  for (const product of visible) {
    const li = document.createElement("li");
    li.className = "product-item";
    if (product.featured) li.classList.add("featured");
    li.dataset.id = String(product.id);

    const name = document.createElement("span");
    name.className = "product-name";
    name.textContent = product.name;

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = CATEGORY_LABELS[product.category] ?? product.category;

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = `${product.price.toFixed(2)} ₽`;

    const quantity = document.createElement("span");
    quantity.className = "product-quantity";
    quantity.textContent = `× ${product.quantity}`;

    const featured = document.createElement("span");
    featured.className = "product-featured";
    featured.textContent = "★";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "edit-btn";
    editBtn.textContent = "Редактировать";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Удалить";

    li.append(name, category, price, quantity, featured, editBtn, deleteBtn);
    productsList.append(li);
  }

  counterEl.textContent = `Товаров: ${products.length} (показано: ${visible.length})`;

  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  totalEl.textContent = total.toFixed(2);
}

function resetForm(): void {
  form?.reset();
  editingId = null;
  if (submitBtn) submitBtn.textContent = "Добавить";
  if (cancelEditBtn) cancelEditBtn.hidden = true;
  updateSubmitState();
}

function fillFormForEdit(product: Product): void {
  if (!nameInput || !categorySelect || !priceInput || !quantityInput || !featuredInput) return;
  nameInput.value = product.name;
  categorySelect.value = product.category;
  priceInput.value = String(product.price);
  quantityInput.value = String(product.quantity);
  featuredInput.checked = product.featured;

  editingId = product.id;
  if (submitBtn) submitBtn.textContent = "Сохранить";
  if (cancelEditBtn) cancelEditBtn.hidden = false;
  updateSubmitState();
}

function updateSubmitState(): void {
  if (!submitBtn) return;
  const draft = parseDraft();
  submitBtn.disabled = draft === null;
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const draft = parseDraft();
    if (!draft) return;

    if (editingId === null) {
      const product: Product = { id: nextId++, ...draft };
      products.push(product);
    } else {
      const index = products.findIndex((p) => p.id === editingId);
      if (index !== -1) {
        products[index] = { id: editingId, ...draft };
      }
    }

    resetForm();
    render();
  });
}

if (cancelEditBtn) {
  cancelEditBtn.addEventListener("click", () => {
    resetForm();
  });
}

for (const input of [nameInput, categorySelect, priceInput, quantityInput]) {
  input?.addEventListener("input", updateSubmitState);
  input?.addEventListener("change", updateSubmitState);
}

if (filterSelect) {
  filterSelect.addEventListener("change", () => {
    render();
  });
}

if (productsList) {
  productsList.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const li = event.target.closest("li.product-item");
    if (!(li instanceof HTMLLIElement)) return;

    const idRaw = li.dataset.id;
    if (idRaw === undefined) return;

    const id = Number(idRaw);
    if (!Number.isInteger(id)) return;

    if (event.target.closest(".delete-btn")) {
      const index = products.findIndex((p) => p.id === id);
      if (index !== -1) {
        products.splice(index, 1);
        if (editingId === id) resetForm();
        render();
      }
      return;
    }

    if (event.target.closest(".edit-btn")) {
      const product = products.find((p) => p.id === id);
      if (product) {
        fillFormForEdit(product);
      }
    }
  });
}

updateSubmitState();
render();