export const categories = [
  { slug: "label-printer", name: "Label Printer", group: "pos", image: "/products/label-printer.jpg", blurb: "Barcode, shipping and price label printers." },
  { slug: "receipt-printer", name: "Receipt Printer", group: "pos", image: "/products/receipt-printer.jpg", blurb: "Fast thermal receipt printers for counters and kitchens." },
  { slug: "barcode-scanner", name: "Barcode Scanner", group: "pos", image: "/products/scanner.jpg", blurb: "Wired and wireless 1D / 2D scanners." },
  { slug: "pos-billing-machine", name: "POS Billing Machine", group: "pos", image: "/products/pos-terminal.jpg", blurb: "All-in-one billing terminals for retail." },
  { slug: "thermal-label-rolls", name: "Thermal Label Rolls", group: "pos", image: "/products/rolls.jpg", blurb: "Receipt and label rolls in common sizes." },
  { slug: "processor", name: "Processors", group: "computers", image: "/products/cpu-1.jpg", blurb: "Desktop CPUs for office and gaming builds." },
  { slug: "motherboard", name: "Motherboards", group: "computers", image: "/products/motherboard-1.jpg", blurb: "Boards for Intel and AMD builds." },
  { slug: "graphics-card", name: "Graphics Cards", group: "computers", image: "/products/gpu-1.jpg", blurb: "Cards for display, design and gaming." },
  { slug: "storage", name: "Storage (SSD)", group: "computers", image: "/products/ssd-nvme.jpg", blurb: "NVMe and SATA solid state drives." },
  { slug: "power-supply", name: "Power Supplies", group: "computers", image: "/products/psu-1.jpg", blurb: "Reliable ATX power supplies." },
  { slug: "cabinet", name: "Cabinets", group: "computers", image: "/products/cabinet-1.jpg", blurb: "PC cases with good airflow." },
  { slug: "cpu-cooler", name: "CPU Coolers", group: "computers", image: "/products/cooler-1.jpg", blurb: "Air coolers that keep processors in check." },
  { slug: "monitor", name: "Monitors", group: "computers", image: "/products/monitor.jpg", blurb: "Screens for billing counters and desktops." },
  { slug: "keyboard-mouse", name: "Keyboards & Mice", group: "computers", image: "/products/keyboard-1.jpg", blurb: "Everyday input devices." },
] as const;

export const computerCategories = categories.filter((c) => c.group === "computers");
export const posCategories = categories.filter((c) => c.group === "pos");

export type CategorySlug = (typeof categories)[number]["slug"];

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  mrp: number;
  description: string;
  features: string[];
  /** A file in public/products/. */
  image: string;
};

// SAMPLE CATALOGUE: replace names, prices and specs with your real products.
export const products: Product[] = [
  { slug: "rv-l400", name: "RV-L400 Shipping Label Printer", category: "label-printer", price: 7999, mrp: 10999, description: "4-inch direct thermal printer for courier and marketplace labels.", features: ["Up to 108 mm print width", "203 dpi", "USB", "Windows drivers"], image: "/products/label-printer.jpg" },
  { slug: "rv-l230", name: "RV-L230 Barcode Label Printer", category: "label-printer", price: 3899, mrp: 5200, description: "Compact label printer for price tags and product barcodes.", features: ["Up to 58 mm labels", "203 dpi", "USB and Bluetooth"], image: "/products/label-printer.jpg" },
  { slug: "rv-r80", name: "RV-R80 Thermal Receipt Printer", category: "receipt-printer", price: 4299, mrp: 5999, description: "80 mm counter printer with auto cutter.", features: ["Auto cutter", "USB and LAN", "Cash drawer port", "ESC/POS compatible"], image: "/products/receipt-printer.jpg" },
  { slug: "rv-r80w", name: "RV-R80W Wi-Fi Receipt Printer", category: "receipt-printer", price: 5999, mrp: 7999, description: "Wireless kitchen and counter printer.", features: ["Wi-Fi, LAN and Bluetooth", "Auto cutter", "Wall mountable"], image: "/products/receipt-printer.jpg" },
  { slug: "rv-r58", name: "RV-R58 Compact Receipt Printer", category: "receipt-printer", price: 2199, mrp: 2999, description: "Affordable 58 mm printer for small shops.", features: ["58 mm paper width", "USB", "Easy paper loading"], image: "/products/receipt-compact.jpg" },
  { slug: "rv-s1", name: "RV-S1 1D Barcode Scanner", category: "barcode-scanner", price: 1299, mrp: 1999, description: "Plug-and-play laser scanner for billing counters.", features: ["1D barcodes", "USB", "No driver needed"], image: "/products/scanner.jpg" },
  { slug: "rv-s2w", name: "RV-S2W Wireless 2D Scanner", category: "barcode-scanner", price: 2999, mrp: 4299, description: "Reads QR codes and barcodes, on paper or a phone screen.", features: ["1D and 2D codes", "2.4 GHz wireless", "Charging cable included"], image: "/products/scanner.jpg" },
  { slug: "rv-pos10", name: "RV-POS10 Touch Billing Machine", category: "pos-billing-machine", price: 18999, mrp: 24999, description: "Touchscreen billing terminal with a built-in printer.", features: ["10-inch touch display", "Built-in printer", "Wi-Fi and Bluetooth"], image: "/products/pos-terminal.jpg" },
  { slug: "rv-pos-h", name: "RV-POS Handheld Billing Machine", category: "pos-billing-machine", price: 8499, mrp: 11500, description: "Handheld Android billing device for counters and delivery.", features: ["Touch display", "58 mm built-in printer", "4G and Wi-Fi"], image: "/products/pos-duo.jpg" },
  { slug: "roll-80", name: "80 mm Thermal Paper Rolls (Pack of 10)", category: "thermal-label-rolls", price: 599, mrp: 850, description: "Smooth, dark-printing receipt rolls.", features: ["80 mm x 50 m", "10 rolls"], image: "/products/rolls.jpg" },
  { slug: "roll-58", name: "58 mm Thermal Paper Rolls (Pack of 20)", category: "thermal-label-rolls", price: 449, mrp: 650, description: "Rolls for compact printers.", features: ["58 mm x 15 m", "20 rolls"], image: "/products/rolls.jpg" },
  { slug: "label-4x6", name: "4x6 Shipping Labels (500 labels)", category: "thermal-label-rolls", price: 399, mrp: 599, description: "Self-adhesive direct thermal shipping labels.", features: ["100 x 150 mm", "500 labels per roll"], image: "/products/rolls.jpg" },
  { slug: "cpu-6core", name: "6-Core Desktop Processor", category: "processor", price: 11499, mrp: 13999, description: "Everyday performance for office work and light gaming.", features: ["6 cores", "Desktop socket", "Cooler sold separately"], image: "/products/cpu-1.jpg" },
  { slug: "cpu-8core", name: "8-Core Desktop Processor", category: "processor", price: 21999, mrp: 26999, description: "More cores for editing, design and heavier workloads.", features: ["8 cores", "High boost clock"], image: "/products/cpu-2.jpg" },
  { slug: "mb-atx", name: "ATX Motherboard", category: "motherboard", price: 12999, mrp: 15999, description: "Full-size board with room to upgrade.", features: ["ATX size", "M.2 slot", "Multiple PCIe slots"], image: "/products/motherboard-1.jpg" },
  { slug: "mb-matx", name: "Micro-ATX Motherboard", category: "motherboard", price: 6499, mrp: 7999, description: "Compact board for budget and office builds.", features: ["Micro-ATX size", "M.2 slot"], image: "/products/motherboard-2.jpg" },
  { slug: "gpu-gaming", name: "Triple-Fan Gaming Graphics Card", category: "graphics-card", price: 42999, mrp: 49999, description: "For gaming and creative work.", features: ["Triple-fan cooling", "HDMI and DisplayPort"], image: "/products/gpu-1.jpg" },
  { slug: "gpu-lp", name: "Low-Profile Graphics Card", category: "graphics-card", price: 4999, mrp: 6499, description: "Adds display outputs to compact PCs.", features: ["Low-profile", "HDMI, DVI and VGA"], image: "/products/gpu-2.jpg" },
  { slug: "ssd-nvme-1tb", name: "1 TB NVMe SSD", category: "storage", price: 6999, mrp: 8999, description: "Fast M.2 drive for quick start-up and loading.", features: ["1 TB", "M.2 NVMe"], image: "/products/ssd-nvme.jpg" },
  { slug: "ssd-sata-480", name: "480 GB SATA SSD", category: "storage", price: 3299, mrp: 4299, description: "An easy upgrade from a hard disk.", features: ["480 GB", "2.5-inch SATA"], image: "/products/ssd-sata.jpg" },
  { slug: "psu-550", name: "550 W Power Supply", category: "power-supply", price: 3999, mrp: 5299, description: "Steady power for everyday builds.", features: ["550 W", "ATX"], image: "/products/psu-1.jpg" },
  { slug: "psu-750", name: "750 W Power Supply", category: "power-supply", price: 6999, mrp: 8999, description: "Headroom for a powerful graphics card.", features: ["750 W", "ATX"], image: "/products/psu-2.jpg" },
  { slug: "case-mid", name: "Mid-Tower Cabinet with Fans", category: "cabinet", price: 3999, mrp: 5499, description: "Airflow-focused case with front fans.", features: ["Mid-tower", "Front fans"], image: "/products/cabinet-1.jpg" },
  { slug: "case-window", name: "Cabinet with Side Window", category: "cabinet", price: 5499, mrp: 6999, description: "Show off your build.", features: ["Side window", "ATX support"], image: "/products/cabinet-2.jpg" },
  { slug: "cooler-tower", name: "Tower CPU Air Cooler", category: "cpu-cooler", price: 2499, mrp: 3299, description: "Single-tower cooler with a quiet fan.", features: ["Heat pipes", "120 mm fan"], image: "/products/cooler-1.jpg" },
  { slug: "cooler-dual", name: "Dual-Fan CPU Air Cooler", category: "cpu-cooler", price: 6499, mrp: 7999, description: "Large cooler for high-performance processors.", features: ["Dual fans", "Multiple heat pipes"], image: "/products/cooler-2.jpg" },
  { slug: "monitor-22", name: "22-inch LCD Monitor", category: "monitor", price: 7499, mrp: 9999, description: "Widescreen monitor for counters and desks.", features: ["22-inch", "Adjustable tilt"], image: "/products/monitor.jpg" },
  { slug: "kbd-wireless", name: "Wireless Keyboard", category: "keyboard-mouse", price: 1299, mrp: 1799, description: "Slim full-size wireless keyboard.", features: ["Full size", "Number pad"], image: "/products/keyboard-1.jpg" },
  { slug: "kbd-wired", name: "Wired USB Keyboard", category: "keyboard-mouse", price: 499, mrp: 699, description: "Simple, dependable and plug-and-play.", features: ["USB", "Full size"], image: "/products/keyboard-2.jpg" },
  { slug: "mouse-wired", name: "Wired Optical Mouse", category: "keyboard-mouse", price: 299, mrp: 449, description: "Comfortable everyday mouse.", features: ["USB", "Optical sensor"], image: "/products/mouse-1.jpg" },
  { slug: "mouse-wireless", name: "Wireless Mouse", category: "keyboard-mouse", price: 699, mrp: 999, description: "Cable-free mouse for a tidy desk.", features: ["Wireless", "Scroll wheel"], image: "/products/mouse-2.jpg" },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const isPrinter = (p: Product) => p.category.endsWith("-printer");
export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");
