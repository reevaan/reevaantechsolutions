// Edit this file to change store details.
export const store = {
  name: "ReeVaaN Tech Solutions",
  // Set these in .env.local (see .env.example). WhatsApp: country code + number, digits only.
  whatsapp: process.env.NEXT_PUBLIC_STORE_WHATSAPP ?? "",
  phone: process.env.NEXT_PUBLIC_STORE_PHONE ?? "",
  email: process.env.NEXT_PUBLIC_STORE_EMAIL ?? "",
  address: process.env.NEXT_PUBLIC_STORE_ADDRESS ?? "",
};

// Cart offer shown on the home banner and applied at checkout.
// Set `percent` to 0 to switch it off.
export const offer = { minPrinters: 2, percent: 15 };
