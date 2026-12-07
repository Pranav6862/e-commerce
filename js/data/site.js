/* ============================================================
   UTILE® — Site configuration: regions, shipping, taxes
   ------------------------------------------------------------
   NOTE: international regions (US / UK / EU) are architectured
   but flagged live:false until supplier fulfilment, payment and
   compliance are confirmed. Prices are explicit per-region
   placeholder values pending supplier quotation.
   ============================================================ */

export const REGIONS = {
  IN: {
    code: 'IN', name: 'India', flag: 'IN',
    currency: 'INR', symbol: '₹', locale: 'en-IN',
    live: true,
    shipping: { fee: 99, freeAbove: 1499, days: [3, 6], note: 'Ships from our India fulfilment partner' },
    tax: 'GST included',
    payments: [
      { id: 'upi', name: 'UPI', note: 'GPay · PhonePe · Paytm', icons: ['UPI'] },
      { id: 'card', name: 'Cards', note: 'Visa · Mastercard · RuPay', icons: ['VISA', 'MC'] },
      { id: 'netbanking', name: 'Net banking', note: 'All major Indian banks', icons: ['NET'] },
    ],
  },
  US: {
    code: 'US', name: 'United States', flag: 'US',
    currency: 'USD', symbol: '$', locale: 'en-US',
    live: false,
    shipping: { fee: 9.99, freeAbove: 75, days: [6, 10], note: 'Fulfilment partner to be confirmed' },
    tax: 'Tax calculated at checkout',
    payments: [
      { id: 'card', name: 'Cards', note: 'Visa · Mastercard · Amex', icons: ['VISA', 'MC'] },
      { id: 'paypal', name: 'PayPal', note: '', icons: ['PP'] },
    ],
  },
  UK: {
    code: 'UK', name: 'United Kingdom', flag: 'UK',
    currency: 'GBP', symbol: '£', locale: 'en-GB',
    live: false,
    shipping: { fee: 7.99, freeAbove: 60, days: [5, 9], note: 'Fulfilment partner to be confirmed' },
    tax: 'VAT calculated at checkout',
    payments: [
      { id: 'card', name: 'Cards', note: 'Visa · Mastercard', icons: ['VISA', 'MC'] },
      { id: 'paypal', name: 'PayPal', note: '', icons: ['PP'] },
    ],
  },
  EU: {
    code: 'EU', name: 'European Union', flag: 'EU',
    currency: 'EUR', symbol: '€', locale: 'de-DE',
    live: false,
    shipping: { fee: 8.99, freeAbove: 65, days: [6, 11], note: 'Fulfilment partner to be confirmed' },
    tax: 'VAT calculated at checkout',
    payments: [
      { id: 'card', name: 'Cards', note: 'Visa · Mastercard', icons: ['VISA', 'MC'] },
      { id: 'paypal', name: 'PayPal', note: '', icons: ['PP'] },
    ],
  },
};

export const CATEGORIES = {
  kitchen: { id: 'kitchen', name: 'Kitchen', hue: 'var(--kitchen)', blurb: 'Small tools that earn their counter space.' },
  home:    { id: 'home',    name: 'Home & cleaning', hue: 'var(--home)', blurb: 'Visible before-and-after, in minutes.' },
  tech:    { id: 'tech',    name: 'Tech & carry', hue: 'var(--tech)', blurb: 'Power, grip and light for the phone-led life.' },
};

export const JOURNAL = [
  {
    slug: 'why-we-test-before-we-list',
    title: 'Why we test before we list anything',
    date: 'Field notes · 01',
    excerpt: 'Every object in the UTILE catalogue survives a two-week home trial before it earns a listing. Here is the checklist our testers run.',
    image: 'assets/products/p-chopper-2.jpg',
    body: [
      'Most dropshipping catalogues are assembled from spreadsheets: search volume, unit cost, a margin target, done. We start the same way — demand data tells us what people want — but the shortlist only becomes a listing after a real home trial.',
      'Our testers are not lab technicians. They cook with the chopper for two weeks, wear the knitwear after the fabric shaver has been over it a dozen times, and vacuum the actual car. They score each object on one question: would you keep this if you had paid for it?',
      'About one in three candidates fails. Common failures: a specification that looked strong on a supplier slide but faded in use, a cleaning tool that worked once and clogged the second time, packaging that falls apart in courier hands. Failures never make the catalogue — that is the whole point of the trial.',
      'When a product passes, we write down exactly what it does and — just as importantly — what it does not do. Those limits end up on the product page, because a product described honestly is a product returned less often.',
    ],
  },
  {
    slug: 'the-demonstration-economy',
    title: 'The demonstration economy',
    date: 'Field notes · 02',
    excerpt: 'Products that show their result sell themselves. What reusable cleaners and snap-charge accessories teach us about honest marketing.',
    image: 'assets/products/p-pet-2.jpg',
    body: [
      'The most persuasive marketing asset in dropshipping is not a discount code — it is a demonstration. A fabric shaver gliding over a pill-covered sleeve, a pet brush lifting fur in one pass: the viewer watches the result and draws their own conclusion.',
      'This is also where the model is most at risk. Demonstrations invite exaggeration: the fabric is stained harder than real life, the suction faces an implausibly dirty car, the “before” is a costume. Customers receive the real product and the gap becomes a return.',
      'Our rule is simple: film the demonstration against real conditions, at the settings the customer will actually use, and caption it with the same limits as the product page. A product that only impresses in a staged clip is a product we do not list — however well the clip performs.',
      'Creators we work with get the same brief: show it working, show it failing if it can fail, and say what it costs. Content like that converts slower than hype and refunds less often — which is the trade we will always take.',
    ],
  },
  {
    slug: 'one-supplier-is-not-a-supply-chain',
    title: 'One supplier is not a supply chain',
    date: 'Field notes · 03',
    excerpt: 'Planning fulfilment for India, the US and Europe means mapping couriers, compliance and batteries before the first order.',
    image: 'assets/products/p-powerbank-2.jpg',
    body: [
      'A dropshipping store with one supplier is a single point of failure wearing a storefront. Batteries move under courier dangerous-goods rules, electronics face market-specific certification, and a delivery estimate that ignores customs is a refund waiting to happen.',
      'So our regional architecture exists before the regions do. Each market gets its own fulfilment partner, its own shipping rules, its own price list and its own compliance checklist. India is live first because that is where our supplier relationships and courier documentation are already in place.',
      'For electrical and wireless products, the bar is higher: applicable certification for the destination market, battery shipping documentation, and a courier that actually accepts the parcel. A cheap supplier that cannot clear those steps is a supplier we cannot use, whatever the margin.',
      'The storefront shows US, UK and EU prices as planning figures. Checkout stays closed in those regions until the fulfilment chain behind them is real — because an international price with no international logistics is just a broken promise with a currency symbol.',
    ],
  },
];

export const POLICIES = {
  about: {
    title: 'About UTILE',
    lede: 'UTILE is a curated catalogue of useful objects. We keep the range small on purpose: every product is tested in a real home before it is listed, and every claim on this site is one we can stand behind.',
    body: [
      { h: 'Our standard', p: ['We look for objects that do one job well: a chopper that actually minces, a fabric shaver that does not pill your knitwear, a vacuum with honest suction. Demand data gets a product onto the shortlist — it never gets a product onto the shelf.', 'Each listing passes a home trial, a supplier documentation check and a compliance review for the markets we ship to. If we cannot verify it, we do not list it.'] },
      { h: 'How fulfilment works', p: ['We are a dropshipping store. When you order, we purchase the item from our vetted supplier, and it ships directly to you. This keeps the catalogue wide without keeping a warehouse full of boxes.', 'It also means our delivery estimates come from real supplier transit data — not from what would look best on a banner.'] },
      { h: 'What we will never do', p: ['No invented reviews, no fake countdowns, no inflated “original” prices. The price you see is the price. If a specification is not yet verified against a sample, we say so.'] },
    ],
  },
  shipping: {
    title: 'Shipping & delivery',
    lede: 'Delivery estimates are calculated from supplier transit data and courier handover times for your region.',
    body: [
      { h: 'India', p: ['Orders dispatch within 1–2 business days from our India fulfilment partner. Estimated delivery is 3–6 business days depending on pincode. Shipping is a flat ₹99, free above ₹1,499.'] },
      { h: 'International', p: ['Our US, UK and EU storefronts are being configured with regional fulfilment partners. Estimates shown for those regions are planning figures and will be confirmed before checkout opens in each market.'] },
      { h: 'Tracking', p: ['Every order ships with trackable courier delivery. Your tracking link appears in your confirmation email once the supplier hands the parcel over.'] },
    ],
  },
  returns: {
    title: 'Returns & refunds',
    lede: 'We want you to keep only what works. Unused items can be returned within 14 days of delivery.',
    body: [
      { h: '14-day returns', p: ['Return window opens on the day your parcel arrives. Items must be unused and in original packaging. Once the return is received and checked, refunds are issued to the original payment method within 5–7 business days.'] },
      { h: 'Damaged or incorrect items', p: ['If an item arrives damaged or is not what you ordered, contact us within 7 days with your order number and a photo. We arrange a replacement or a full refund — whichever you prefer.'] },
      { h: 'Non-returnable items', p: ['For hygiene and safety, items that have been used on skin or food preparation surfaces cannot be returned unless faulty. This is stated on each product page where it applies.'] },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    lede: 'The questions our customers actually ask, answered plainly.',
    body: [
      { h: 'Ordering', faqs: [
        { q: 'How long does delivery take in India?', a: 'Orders dispatch within 1–2 business days and typically arrive in 3–6 business days. You will receive a tracking link by email once your parcel is with the courier.' },
        { q: 'Can I change or cancel my order?', a: 'Within 4 hours of placing it, yes — contact us with your order number and we will amend or cancel before dispatch. After dispatch, the returns process applies.' },
        { q: 'Which payment methods do you accept?', a: 'UPI, all major cards and net banking in India. International payment methods activate with each regional storefront.' },
      ]},
      { h: 'Products', faqs: [
        { q: 'Are the specifications on product pages final?', a: 'Specifications come from supplier documentation and are re-verified against samples during onboarding. Where a figure is still pending verification it is marked on the page. Never scaled in advertising until confirmed.' },
        { q: 'Do you sell electrical items with certification for India?', a: 'Electrical and wireless products are listed only after applicable compliance checks for the destination market (BIS/WPC where relevant). If a product cannot meet them, it is not listed.' },
        { q: 'What if my product stops working?', a: 'Every product is covered by a 6-month replacement warranty against manufacturing defects. Contact us with your order number and we arrange a replacement.' },
      ]},
      { h: 'Returns', faqs: [
        { q: 'How do I start a return?', a: 'Email your order number to care@utile.example within 14 days of delivery. We approve the return, arrange a pickup or share a drop-off point, and refund you once the item passes inspection.' },
        { q: 'When will I get my refund?', a: '5–7 business days after the returned item reaches our supplier and passes inspection, credited to the original payment method.' },
      ]},
    ],
  },
  privacy: {
    title: 'Privacy policy',
    lede: 'We collect the minimum data needed to take your order and deliver it. This policy explains what that is and what we never do.',
    body: [
      { h: 'What we collect', p: ['Account and order details (name, delivery address, contact information), payment references from our payment gateway, and site usage analytics. We never store your full card number.'] },
      { h: 'What we do with it', p: ['Fulfil your orders, provide customer support, prevent fraud, and — only with your consent — send occasional product notes you can unsubscribe from at any time.'] },
      { h: 'What we never do', p: ['We never sell your personal data. We never share it beyond the suppliers, couriers and payment processors directly involved in delivering your order.'] },
      { h: 'Your rights', p: ['You can request a copy, correction or deletion of your personal data at any time by writing to care@utile.example.'] },
    ],
  },
  terms: {
    title: 'Terms & conditions',
    lede: 'The agreement between you and UTILE when you shop with us.',
    body: [
      { h: 'Orders & pricing', p: ['All prices are shown in your selected regional currency and include applicable taxes where stated. We correct pricing errors as soon as they are found and will honour a correctly priced order.'] },
      { h: 'Product information', p: ['We describe products from supplier documentation and our own trials. Colours and dimensions can vary slightly between production batches. Where a claim is pending verification, it is labelled.'] },
      { h: 'Warranty', p: ['A 6-month replacement warranty covers manufacturing defects. It does not cover damage from misuse, unauthorised modification, or normal wear.'] },
      { h: 'Liability', p: ['Our liability for any claim arising from a purchase is limited to the amount you paid for the product. Nothing in these terms affects your statutory consumer rights.'] },
    ],
  },
};
