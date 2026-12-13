export type ArtKind =
  | "label"
  | "receipt"
  | "scanner"
  | "pos"
  | "roll";

export const categories = [
  { slug: "label-printer", name: "Label Printer", art: "label", blurb: "Barcode, shipping and price label printers." },
  { slug: "receipt-printer", name: "Receipt Printer", art: "receipt", blurb: "Fast thermal receipt printers for counters and kitchens." },
  { slug: "barcode-scanner", name: "Barcode Scanner", art: "scanner", blurb: "Wired and wireless 1D / 2D scanners." },
  { slug: "pos-billing-machine", name: "POS Billing Machine", art: "pos", blurb: "All-in-one billing terminals for retail." },
  { slug: "thermal-label-rolls", name: "Thermal Label Rolls", art: "roll", blurb: "Receipt and label rolls in common sizes." },
] as const satisfies readonly { slug: string; name: string; art: ArtKind; blurb: string }[];

export type CategorySlug = (typeof categories)[number]["slug"];

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  mrp: number;
  description: string;
  features: string[];
  /** Put a photo in public/products/ and set e.g. "/products/rv-r80.jpg". */
  image?: string;
};

// SAMPLE CATALOGUE: replace names, prices and specs with your real products.
export const products: Product[] = [
  { slug: "rv-l400", name: "RV-L400 Shipping Label Printer", category: "label-printer", price: 7999, mrp: 10999, description: "4-inch direct thermal printer for courier and marketplace labels.", features: ["Up to 108 mm print width", "203 dpi", "USB", "Windows drivers"] },
  { slug: "rv-l230", name: "RV-L230 Barcode Label Printer", category: "label-printer", price: 3899, mrp: 5200, description: "Compact label printer for price tags and product barcodes.", features: ["Up to 58 mm labels", "203 dpi", "USB and Bluetooth"] },
  { slug: "rv-r80", name: "RV-R80 Thermal Receipt Printer", category: "receipt-printer", price: 4299, mrp: 5999, description: "80 mm counter printer with auto cutter.", features: ["Auto cutter", "USB and LAN", "Cash drawer port", "ESC/POS compatible"] },
  { slug: "rv-r80w", name: "RV-R80W Wi-Fi Receipt Printer", category: "receipt-printer", price: 5999, mrp: 7999, description: "Wireless kitchen and counter printer.", features: ["Wi-Fi, LAN and Bluetooth", "Auto cutter", "Wall mountable"] },
  { slug: "rv-r58", name: "RV-R58 Compact Receipt Printer", category: "receipt-printer", price: 2199, mrp: 2999, description: "Affordable 58 mm printer for small shops.", features: ["58 mm paper width", "USB", "Easy paper loading"] },
  { slug: "rv-s1", name: "RV-S1 1D Barcode Scanner", category: "barcode-scanner", price: 1299, mrp: 1999, description: "Plug-and-play laser scanner for billing counters.", features: ["1D barcodes", "USB", "No driver needed"] },
  { slug: "rv-s2w", name: "RV-S2W Wireless 2D Scanner", category: "barcode-scanner", price: 2999, mrp: 4299, description: "Reads QR codes and barcodes, on paper or a phone screen.", features: ["1D and 2D codes", "2.4 GHz wireless", "Charging cable included"] },
  { slug: "rv-pos10", name: "RV-POS10 Touch Billing Machine", category: "pos-billing-machine", price: 18999, mrp: 24999, description: "Touchscreen billing terminal with a built-in printer.", features: ["10-inch touch display", "Built-in printer", "Wi-Fi and Bluetooth"] },
  { slug: "rv-pos-h", name: "RV-POS Handheld Billing Machine", category: "pos-billing-machine", price: 8499, mrp: 11500, description: "Handheld Android billing device for counters and delivery.", features: ["Touch display", "58 mm built-in printer", "4G and Wi-Fi"] },
  { slug: "roll-80", name: "80 mm Thermal Paper Rolls (Pack of 10)", category: "thermal-label-rolls", price: 599, mrp: 850, description: "Smooth, dark-printing receipt rolls.", features: ["80 mm x 50 m", "10 rolls"] },
  { slug: "roll-58", name: "58 mm Thermal Paper Rolls (Pack of 20)", category: "thermal-label-rolls", price: 449, mrp: 650, description: "Rolls for compact printers.", features: ["58 mm x 15 m", "20 rolls"] },
  { slug: "label-4x6", name: "4x6 Shipping Labels (500 labels)", category: "thermal-label-rolls", price: 399, mrp: 599, description: "Self-adhesive direct thermal shipping labels.", features: ["100 x 150 mm", "500 labels per roll"] },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const isPrinter = (p: Product) => p.category.endsWith("-printer");
export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");
