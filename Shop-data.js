// ===== Pop Parlor shop settings. Edit this file only. =====

// 1) Your brand. Change the name here and it updates across the shop.
export const BRAND = { name: "Pop Parlor" };

// 2) Paste your Firebase web app config here
//    (Firebase console > Project settings > Your apps > Web app > Config).
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  appId: "YOUR_APP_ID"
};

// 3) Money settings
export const CURRENCY = "$";
export const DELIVERY = 3; // flat delivery charge

// 4) Optional: your WhatsApp number, digits only with country code (example: 8801700000000).
//    If set, customers get a "Send this order on WhatsApp" button after ordering.
export const WHATSAPP = "";

// 5) Payment methods. Turn on the ones you accept by setting enabled to true.
//    For bKash or Nagad, put your own number. Customers send money, then type the transaction ID.
export const PAYMENTS = [
  { id: "cod", label: "Cash on delivery", enabled: true },
  { id: "bkash", label: "bKash", number: "01XXXXXXXXX", enabled: false },
  { id: "nagad", label: "Nagad", number: "01XXXXXXXXX", enabled: false }
];

// 6) Starter products. After you sign in to admin.html you can manage products there
//    (add, change price, set stock, hide). Keep each id unique and never change an id later.
//    stock: leave it out for "unlimited".
export const PRODUCTS = [
  { id: "mango-lassi", name: "Mango Lassi", desc: "Creamy, sweet and a little tangy.", price: 2.5, color: "#f2a516" },
  { id: "lime-rickey", name: "Lime Rickey", desc: "Sharp, cold and very green.", price: 2.5, color: "#2fa36f" },
  { id: "berry-fizz", name: "Berry Fizz", desc: "Blackberry and a squeeze of lemon.", price: 2.5, color: "#8a5cc8" },
  { id: "ginger-snap", name: "Ginger Snap", desc: "Spicy root with a warm finish.", price: 2.5, color: "#e0832b" },
  { id: "cherry-cola", name: "Cherry Cola", desc: "Dark cherry with a fizzy kick.", price: 2.5, color: "#b3203a" },
  { id: "six-pack", name: "Mixed six-pack", desc: "Six cold bottles, a mix of our flavors.", price: 13, color: "#e0457b" },
  { id: "party-box", name: "Party box (12)", desc: "Twelve bottles for friends and family.", price: 24, color: "#1c2b5a" }
];

export const configured = !String(firebaseConfig.apiKey).startsWith("YOUR_");
