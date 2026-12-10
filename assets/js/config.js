/* =========================================================
   CAKES AMI — SITE SETTINGS
   Everything the owner may want to change lives here.
   No backend needed: this is a fully static website.
   ========================================================= */
window.CA_CONFIG = {
  business: {
    name: "Cakes Ami",
    tagline: "Baked with love, served with joy",
    phone: "604-250-9441",
    email: "cakesami@outlook.com",
    area: "Greater Vancouver, BC",          // shown in the footer / contact page
    pickupNote: "Pickup only — exact pickup address is shared once your order is confirmed.",
    hours: "Orders by appointment · Mon–Sun",
    instagram: "https://www.instagram.com/ami_cakes_ca/",
    instagramHandle: "@ami_cakes_ca",
    facebook: "https://www.facebook.com/profile.php?id=61550721065017",
    whatsapp: "16042509441"                 // digits only, used for the WhatsApp button. Leave "" to hide.
  },

  currency: "CAD",
  leadTimeDays: 5,       // days of notice shown for simple cakes (themed/sculpted/tiered: 2 weeks)

  /* ---------- Payments (Interac e-Transfer) ---------- */
  etransfer: {
    email: "cakesami@outlook.com",
    depositPercent: 50
  },

  /* ---------- EmailJS (recommended) ----------
     Paste your IDs from https://dashboard.emailjs.com — see EMAILJS-SETUP.md for the templates.
     When publicKey + serviceId + a template are filled in, that form sends through EmailJS. */
  emailjs: {
    publicKey: "uSLDqzCpvgQJgXPts",          // Account → General → Public Key
    serviceId: "service_fvywskq",          // Email Services → Service ID   (e.g. "service_abc123")
    templates: {
      order: "",            // new order → sent to the owner                   (e.g. "template_order")
      orderCustomer: "",    // OPTIONAL order confirmation → sent to customer
      contact: "template_m93es5l",          // contact / custom-cake enquiry → owner
      newsletter: ""        // OPTIONAL newsletter sign-up → owner
    }
  },

  /* ---------- Google reviews (home page) ----------
     url:      the link to your reviews (Google Business Profile → Share → copy link)
     writeUrl: the "leave a review" link (Business Profile → Ask for reviews → copy link)
     reviews:  copy a few REAL reviews here so they show on the home page, e.g.
               { name: "Priya S.", stars: 5, text: "The cake was beautiful…", when: "October 2026" }
     Until url is filled in, the button searches Google for the business. */
  googleReviews: {
    url: "",
    writeUrl: "",
    rating: "",          // e.g. "5.0"
    count: "",           // e.g. "23"
    reviews: []
  },

  /* ---------- Forms fallback (optional) ----------
     Static sites can't send email on their own. Two ways to receive orders & messages:
     1) Leave formEndpoint "" → the visitor's email app opens with the order pre-filled (works everywhere).
     2) Create a free form at https://formspree.io and paste its URL here, e.g.
        "https://formspree.io/f/abcdwxyz" → orders arrive in the owner's inbox automatically. */
  formEndpoint: "",

  /* ---------- Gallery: Google Drive ----------
     1) Put photos in a Google Drive folder → Share → "Anyone with the link" → Viewer.
     2) Copy the folder ID from its URL: drive.google.com/drive/folders/<THIS_PART>
     3) Create an API key at console.cloud.google.com (enable "Google Drive API"),
        restrict it to your website domain.
     Until both are filled in, the gallery shows the product photos in /assets/img/products. */
  googleDrive: {
    apiKey: "AIzaSyBC2PQqJA0_jzRwRMxgGSZu2PklaBzp5g4",
    folderId: "1gHPdB1YG1pxNlMRkxgH8zAKBjk2i9f5L"
  },

  /* ---------- Order tracking: Google Sheet ----------
     1) Make a Google Sheet with columns:  Order ID | Status | Pickup Date | Note
        Status must be one of: Received, Confirmed, Baking, Ready, Completed
     2) File → Share → Publish to web → choose the sheet → "Comma-separated values (.csv)" → Publish.
     3) Paste the published CSV link below.
     Until it is set, tracking shows orders placed from the customer's own device. */
  trackingSheetCsv: ""
};
