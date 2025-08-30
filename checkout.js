let productName = "Laptop";
let price = 90;
let inStock = true;
let discount = null;
let orderId = 1234567890123456789n;
let shippingCost;

let quantity = prompt(
  `Product: ${productName}\nPrice: $${price}\nHow many ${productName}s do you want to buy?`
);

if (!inStock) {
  console.log(`Product '${productName}' is out of stock!`);
} else {
  quantity = Number(quantity);

  if (!quantity) {
    console.log("Invalid quantity!");
  } else {
    let total = price * quantity;

    if (discount) {
      total -= discount;
    }

    if (total >= 100) {
      shippingCost = 0;
    } else if (total >= 50) {
      shippingCost = 5;
    } else {
      shippingCost = 10;
    }

    let paymentMethod = prompt("Choose payment method: credit, paypal, cash");
    let paymentMessage;

    switch (paymentMethod) {
      case "credit":
        paymentMessage = "Paid by credit card";
        break;
      case "paypal":
        paymentMessage = "Paid via PayPal";
        break;
      case "cash":
        paymentMessage = "Cash on delivery";
        break;
      default:
        paymentMessage = "Payment method not recognized";
    }

    console.log(`
    Order ID: ${orderId}
    Product: ${productName}
    Quantity: ${quantity}
    Total: $${total}
    Shipping: $${shippingCost}
    Payment: ${paymentMessage}
    Status: Order confirmed!
        `);
  }
}
