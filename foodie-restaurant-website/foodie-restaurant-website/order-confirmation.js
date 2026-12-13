const confirmationCard = document.getElementById("confirmationCard");
const missingOrder = document.getElementById("missingOrder");
const currency = (amount) => "₹" + amount.toLocaleString("en-IN");

function isValidOrder(order) {
  return (
    order &&
    typeof order.id === "string" &&
    Number.isFinite(Date.parse(order.placedAt)) &&
    Array.isArray(order.items) &&
    order.items.length > 0 &&
    order.items.every(
      (item) =>
        typeof item.name === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        Number.isFinite(item.price) &&
        item.price >= 0,
    ) &&
    Number.isFinite(order.total) &&
    order.total >= 0
  );
}

function showMissingOrder() {
  missingOrder.hidden = false;
}

let order;
try {
  order = JSON.parse(sessionStorage.getItem("foodie:lastOrder") || "null");
} catch (error) {
  console.error("Could not read the saved order for the receipt.", error);
  order = null;
}

if (isValidOrder(order)) {
  document.getElementById("orderNumber").textContent = order.id;
  const orderDate = new Date(order.placedAt);
  const orderDateElement = document.getElementById("orderDate");
  orderDateElement.dateTime = orderDate.toISOString();
  orderDateElement.textContent = orderDate.toLocaleString();

  const receiptItems = document.getElementById("receiptItems");
  order.items.forEach((item) => {
    const row = document.createElement("tr");
    const values = [
      item.name,
      String(item.quantity),
      currency(item.price),
      currency(item.price * item.quantity),
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    receiptItems.append(row);
  });

  document.getElementById("orderTotal").textContent = currency(order.total);
  confirmationCard.hidden = false;
} else {
  showMissingOrder();
}

document.getElementById("printReceipt").addEventListener("click", () => {
  window.print();
});
