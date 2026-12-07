/* ============================================================
   UTILE® — Product catalogue
   ------------------------------------------------------------
   DATA PROVENANCE (read before editing):
   · Prices are PLACEHOLDER retail figures per region, pending
     supplier quotations. They are set explicitly per region —
     never auto-converted.
   · Specs reflect supplier listings for the product class and
     must be re-verified against physical samples before any
     paid marketing runs. The site states this to customers.
   · Imagery is placeholder product photography sourced from
     publicly listed marketplace assets, to be replaced with
     licensed supplier/brand assets at launch.
   ============================================================ */

export const PRODUCTS = [
  {
    id: 'kitchen-01',
    slug: 'mini-electric-chopper',
    name: 'Mini Electric Chopper',
    tagline: 'Onion, garlic and chillies — minced in about 30 seconds, without tears on the cutting board.',
    cat: 'kitchen',
    demo: 'chop',
    prices: { IN: 1499, US: 19.99, UK: 17.99, EU: 18.99 },
    imgs: ['assets/products/p-chopper-1.jpg', 'assets/products/p-chopper-2.jpg'],
    blurb: 'A 3-cup USB-rechargeable chopper that lives on the counter and actually gets used.',
    story: 'Most weeknight cooking fails at the first onion. This 3-cup chopper takes a whole onion, three garlic cloves and two chillies at once — press the lid twice and you are done before the pan has heated. The bowl rinses clean under a tap; the blade lifts out for a proper wash.',
    features: [
      { icon: 'blade', title: 'Two-level stainless blade', text: 'Pulses coarse for salsa, fine for chutney. Lifts out for cleaning.' },
      { icon: 'usb', title: 'USB rechargeable', text: 'One charge covers roughly 30 chopping sessions.' },
      { icon: 'drop', title: 'Rinse-clean bowl', text: 'Food-grade 3-cup bowl with a drain-free rinse design.' },
      { icon: 'weight', title: 'Under half a kilo', text: 'Light enough to keep on the counter, not in a cupboard.' },
    ],
    specs: [
      ['Capacity', '3 cups (approx. 600 ml)'],
      ['Power', 'USB rechargeable, 40 W class motor'],
      ['Blade', 'Two-level 304 stainless steel'],
      ['Cleaning', 'Bowl and blade rinse under tap; body wipe-clean'],
      ['In the box', 'Chopper, bowl, lid, USB cable, brush'],
    ],
    includes: 'Chopper body, 3-cup bowl, lid with motor, USB cable, cleaning brush.',
    faqs: [
      { q: 'Can it handle raw onion and garlic?', a: 'Yes — that is its primary job. Pulse 2–3 times for a mince; it is not designed for doughs, nut butters or ice.' },
      { q: 'Is the bowl dishwasher safe?', a: 'The bowl tolerates a top-rack dishwasher cycle, but rinsing under a tap is faster and keeps the blade housing dry.' },
      { q: 'How long does one charge last?', a: 'Around 30 typical chopping sessions of 20–30 seconds each. A full charge takes roughly 2 hours over USB.' },
    ],
  },
  {
    id: 'kitchen-02',
    slug: 'handheld-milk-frother',
    name: 'Handheld Milk Frother',
    tagline: 'Café-style foam on the stove, at the desk, or at the counter — no machine required.',
    cat: 'kitchen',
    demo: 'whisk',
    prices: { IN: 899, US: 12.99, UK: 10.99, EU: 11.99 },
    imgs: ['assets/products/p-frother-1.jpg', 'assets/products/p-frother-2.jpg'],
    blurb: 'A three-speed frother wand that turns hot or cold milk into foam in about 20 seconds.',
    story: 'A frother wand is the cheapest upgrade a home coffee gets. This one runs at three speeds, foams hot milk for cappuccinos and cold milk for iced lattes, and stands on its own base so it does not wander around the kitchen. One set of AAA batteries covers weeks of daily use.',
    features: [
      { icon: 'spark', title: 'Three speeds', text: 'Gentle for lactte foam, full tilt for thick cappuccino crowns.' },
      { icon: 'drop', title: 'Hot or cold milk', text: 'Foams dairy and plant milks up to about 60°C.' },
      { icon: 'weight', title: 'Pocketable', text: 'Slides into a drawer or a work bag for the office espresso.' },
      { icon: 'shield', title: 'Stand included', text: 'Keeps the whisk off the counter between uses.' },
    ],
    specs: [
      ['Speeds', '3 speed settings'],
      ['Power', '2 × AAA batteries (not included)'],
      ['Whisk', 'Food-grade stainless coil, replaceable head'],
      ['Cleaning', 'Rinse whisk under running water; never immerse the body'],
      ['In the box', 'Frother wand, stand, two whisk heads'],
    ],
    includes: 'Frother wand, charging-free stand, two whisk heads.',
    faqs: [
      { q: 'Does it work with plant milks?', a: 'Yes — oat and soy milks foam well. Very low-fat plant milks foam less than whole dairy; a splash of protein-rich oat milk gives the closest result.' },
      { q: 'Is the body washable?', a: 'Only the whisk head is rinseable. Wipe the motor body with a damp cloth and never submerge it.' },
      { q: 'How many drinks per battery set?', a: 'Roughly 40–60 uses of 20 seconds each with standard alkaline AAA cells.' },
    ],
  },
  {
    id: 'kitchen-03',
    slug: 'air-fryer-accessories-bundle',
    name: 'Air-Fryer Accessories Bundle',
    tagline: 'The seven-piece kit that turns an air fryer into a mini oven — muffins, eggs, skewers and reheating pizza.',
    cat: 'kitchen',
    demo: 'airfryer',
    prices: { IN: 1299, US: 17.99, UK: 15.99, EU: 16.99 },
    imgs: ['assets/products/p-airfryer-1.jpg', 'assets/products/p-airfryer-2.jpg'],
    blurb: 'Silicone cups, a skewer rack, a steel tray and a pizza pan — sized for common 4–6 litre baskets.',
    story: 'An air fryer is a small convection oven pretending to be a gadget. This bundle gives it the missing cookware: eight silicone muffin cups for eggs and cakes, a stainless skewer rack, a perforated tray and a pizza pan. Everything is food-grade and rated for continuous oven use well above air-fryer temperatures.',
    features: [
      { icon: 'heat', title: 'Food-grade silicone', text: 'BPA-free cups rated for oven temperatures.' },
      { icon: 'box', title: 'Seven pieces', text: 'Cups, skewer rack, tray, pizza pan and a recipe card.' },
      { icon: 'drop', title: 'Dishwasher safe', text: 'Every piece survives the top rack.' },
      { icon: 'spark', title: 'Non-stick release', text: 'Silicone cups peel off cleanly from batters.' },
    ],
    specs: [
      ['Contents', '8 silicone cups, skewer rack, perforated tray, pizza pan'],
      ['Material', 'Food-grade silicone and 430 stainless steel'],
      ['Temperature', 'Rated for continuous oven use (check rating card in box)'],
      ['Fit', 'Sized for common 4–6 litre baskets; measure yours before ordering'],
      ['In the box', 'Accessory bundle and recipe card'],
    ],
    includes: '8 silicone muffin cups, skewer rack, perforated tray, pizza pan, recipe card.',
    faqs: [
      { q: 'Will it fit my air fryer?', a: 'The set is sized for 4–6 litre baskets. Measure your basket diameter; the cups are about 7 cm across.' },
      { q: 'Is the silicone safe at air-fryer temperatures?', a: 'Yes — the cups are rated for continuous oven use, which exceeds air-fryer temperatures. The rating card in the box carries the exact figure.' },
      { q: 'Can I reheat pizza in it?', a: 'That is what the pizza pan is for. Two to three minutes at 180°C restores a crisp base.' },
    ],
  },
  {
    id: 'home-01',
    slug: 'reusable-pet-hair-remover',
    name: 'Reusable Pet Hair Remover',
    tagline: 'Lift embedded fur from the couch, the car seat and the blanket — no tape, no refills, nothing to throw away.',
    cat: 'home',
    demo: 'fur',
    prices: { IN: 699, US: 9.99, UK: 8.49, EU: 8.99 },
    imgs: ['assets/products/p-pet-1.jpg', 'assets/products/p-pet-2.jpg'],
    blurb: 'A self-cleaning lint brush that works on fabric furniture, clothing, carpets and car seats.',
    story: 'Lint rollers work once and then landfill. This brush lifts fur with a textured bristle pad, and a single dip into its own base pulls the hair off the bristles — the collected fur stays in a compartment you empty into the bin. One brush replaces hundreds of adhesive rolls.',
    features: [
      { icon: 'brush', title: 'Reusable by design', text: 'No refills, no adhesive, nothing to repurchase.' },
      { icon: 'drop', title: 'Self-cleaning base', text: 'Dip and twist to strip collected hair off the bristles.' },
      { icon: 'wind', title: 'Multi-surface', text: 'Sofa fabric, clothing, carpets, car seats and upholstery.' },
      { icon: 'shield', title: 'Gentle on fabric', text: 'Textured bristles lift fur without snagging weaves.' },
    ],
    specs: [
      ['Type', 'Reusable lint and pet-hair brush with self-cleaning base'],
      ['Surfaces', 'Fabric upholstery, clothing, carpets, car seats'],
      ['Cleaning', 'Base pulls collected hair into a removable compartment'],
      ['Refills', 'None required'],
      ['In the box', 'Brush and self-cleaning base'],
    ],
    includes: 'Pet hair brush and self-cleaning base.',
    faqs: [
      { q: 'Does it remove fur from a heavy-shedding dog?', a: 'It lifts embedded fur from fabric in passes. On very heavy shedding, work in sections and empty the compartment as it fills.' },
      { q: 'Will it damage velvet or knitwear?', a: 'On velvet, test a small area first. On knitwear, use light single-direction strokes to avoid pulling stitches.' },
      { q: 'How do I clean the brush itself?', a: 'The dip-base does the work. For a deep clean, lift the bristle pad out and rinse it, then air-dry.' },
    ],
  },
  {
    id: 'home-02',
    slug: 'rechargeable-fabric-shaver',
    name: 'Rechargeable Fabric Shaver',
    tagline: 'Bring pill-covered knits and sofa arms back to a smooth, even nap — without cutting the fabric.',
    cat: 'home',
    demo: 'shaver',
    prices: { IN: 1199, US: 15.99, UK: 13.99, EU: 14.99 },
    imgs: ['assets/products/p-shaver-1.jpg', 'assets/products/p-shaver-2.jpg'],
    blurb: 'A USB-C rechargeable defuzzer with a safety guard that lifts pills instead of grabbing them.',
    story: 'Pilling is friction, not wear-out — and it makes good clothes look old. This defuzzer floats a fine safety mesh over the fabric and trims only the pills that rise through the holes, so the weave underneath stays untouched. Three speeds cover delicates through sofa upholstery.',
    features: [
      { icon: 'blade', title: 'Safety mesh guard', text: 'Fabric stays flat; only pills reach the blades.' },
      { icon: 'spark', title: 'Three speeds', text: 'Low for delicates and fleece, high for furniture.' },
      { icon: 'usb', title: 'USB-C charging', text: 'Around 60 minutes of use per full charge.' },
      { icon: 'box', title: 'Large lint chamber', text: 'See-through bin empties in one open.' },
    ],
    specs: [
      ['Blades', 'Six-leaf stainless head under safety mesh'],
      ['Speeds', '3 settings'],
      ['Power', 'USB-C rechargeable, approx. 60 min runtime'],
      ['Safety', 'Auto-stop when the guard is removed'],
      ['In the box', 'Defuzzer, USB-C cable, cleaning brush'],
    ],
    includes: 'Fabric shaver, USB-C cable, cleaning brush.',
    faqs: [
      { q: 'Will it damage my knitwear?', a: 'Used correctly — flat, light pressure, appropriate speed — it trims pills only. On cashmere or loose knits, start on the lowest speed and test inside a hem.' },
      { q: 'Can I use it on the sofa?', a: 'Yes, on upholstery fabric. Use medium to high speed and keep the head flat against the surface.' },
      { q: 'How do I empty and clean it?', a: 'Slide the lint chamber open and tip the pills into a bin. The brush in the box clears the blade housing.' },
    ],
  },
  {
    id: 'home-03',
    slug: 'compact-car-vacuum',
    name: 'Compact Car Vacuum',
    tagline: 'A cordless handheld vacuum that lives in the door pocket and handles crumbs, sand and pet hair.',
    cat: 'home',
    demo: 'vacuum',
    prices: { IN: 1799, US: 24.99, UK: 21.99, EU: 23.99 },
    imgs: ['assets/products/p-vacuum-1.jpg', 'assets/products/p-vacuum-2.jpg'],
    blurb: 'Two suction modes, two nozzles, USB-C fast charge — sized for the car, the desk and the sofa gap.',
    story: 'Car seats collect what kitchens do. This handheld runs two modes — everyday crumbs and a boost mode for embedded seat-crevice sand — and ships with a crevice nozzle and a brush nozzle. The filter rinses clean, so suction does not fade over months.',
    features: [
      { icon: 'wind', title: 'Two suction modes', text: 'Standard for crumbs, boost for sand and seat crevices.' },
      { icon: 'usb', title: 'USB-C fast charge', text: 'Full charge in about 3 hours, roughly 25 minutes of use.' },
      { icon: 'box', title: 'Two nozzles', text: 'Crevice tool and brush tool in the box.' },
      { icon: 'drop', title: 'Washable filter', text: 'Rinse, dry, refit — no replacements to buy.' },
    ],
    specs: [
      ['Type', 'Cordless handheld vacuum'],
      ['Suction', 'Two modes (standard and boost) — rated by manufacturer, verify on sample'],
      ['Runtime', 'Approx. 25 minutes per full charge'],
      ['Charging', 'USB-C, approx. 3 hours'],
      ['In the box', 'Vacuum, crevice nozzle, brush nozzle, USB-C cable, filter'],
    ],
    includes: 'Vacuum, crevice nozzle, brush nozzle, USB-C cable, spare filter.',
    faqs: [
      { q: 'Is the suction claim honest?', a: 'The product carries a manufacturer rating for two modes. We list the class figure and re-verify it against a sample during onboarding before advertising a specific number.' },
      { q: 'Can it pick up pet hair from seats?', a: 'With the brush nozzle on boost mode, yes — on fabric seats. Long human hair can wrap around the brush roll.' },
      { q: 'How often do I clean the filter?', a: 'Every few weeks with regular use. Rinse under water, dry fully, refit. A dry filter keeps suction at its rated level.' },
    ],
  },
  {
    id: 'tech-01',
    slug: 'magnetic-power-bank',
    name: 'Magnetic Power Bank · 10,000 mAh',
    tagline: 'Snaps to the back of the phone and charges it — no cable to find, no pocket full of wire.',
    cat: 'tech',
    demo: 'charge',
    prices: { IN: 2499, US: 29.99, UK: 26.99, EU: 28.99 },
    imgs: ['assets/products/p-powerbank-1.jpg', 'assets/products/p-powerbank-2.jpg'],
    blurb: 'A 10,000 mAh magnetic pack with USB-C wired fast charging for the desk and the wireless snap for the street.',
    story: 'Wireless charging only works if the pack stays put — so the magnets do the holding and the phone never slides off mid-charge. At 10,000 mAh it covers roughly two full phone charges, and the USB-C port handles wired fast charging when speed matters more than tidiness. Power banks ship under courier battery rules; our fulfilment partners are set up for that.',
    features: [
      { icon: 'magnet', title: 'Magnetic snap', text: 'Holds flush on compatible phones; plates included for others.' },
      { icon: 'battery', title: '10,000 mAh', text: 'Roughly two phone charges; check your phone battery size.' },
      { icon: 'usb', title: 'USB-C fast charge', text: 'Wired top-ups for the phone and the pack itself.' },
      { icon: 'shield', title: 'Battery-shipping ready', text: 'Fulfilment partners handle courier battery documentation.' },
    ],
    specs: [
      ['Capacity', '10,000 mAh lithium polymer'],
      ['Wireless output', 'Magnetic snap charging (wattage per supplier spec)'],
      ['Wired output', 'USB-C, fast-charge class (verify exact watts on sample)'],
      ['Compliance', 'Battery shipping documentation handled by fulfilment partner; BIS/WPC checks apply for India'],
      ['In the box', 'Power bank, USB-C cable, magnetic plates'],
    ],
    includes: 'Power bank, USB-C cable, two magnetic plates.',
    faqs: [
      { q: 'Does it work with a phone case?', a: 'With slim, case-friendly magnets, yes. Thick wallet cases reduce hold strength; the included plates bond to the case instead.' },
      { q: 'Can I carry it on a flight?', a: 'A 10,000 mAh (approx. 37 Wh) pack is within standard cabin limits, but airline rules vary — check your carrier before you fly.' },
      { q: 'How fast is the wired charging?', a: 'It supports USB-C fast charging; the exact wattage is confirmed against the sample and printed in the final listing. Never quoted from a supplier slide alone.' },
    ],
  },
  {
    id: 'tech-02',
    slug: 'magnetic-car-phone-holder',
    name: 'Magnetic Car Phone Holder',
    tagline: 'One hand on the wheel, one snap for the phone — a magnet mount that aims and holds in a second.',
    cat: 'tech',
    demo: 'holder',
    prices: { IN: 999, US: 13.99, UK: 12.49, EU: 12.99 },
    imgs: ['assets/products/p-holder-1.jpg', 'assets/products/p-holder-2.jpg'],
    blurb: 'A 360° vent and dash mount with a magnet array that holds through potholes and phone cases.',
    story: 'Fiddly cradle arms are how phones end up on the car floor. This mount snaps the phone on magnetically and rotates a full 360°, so portrait for calls and landscape for navigation take the same one-second motion. It installs on air vents or the dash without tools.',
    features: [
      { icon: 'magnet', title: 'Snap-on magnet', text: 'Holds through potholes; aim with one hand, drive with the other.' },
      { icon: 'spark', title: '360° rotation', text: 'Portrait and landscape without loosening a single screw.' },
      { icon: 'box', title: 'Vent + dash mount', text: 'Both brackets in the box, no tools needed.' },
      { icon: 'shield', title: 'Case-friendly plates', text: 'Stick-on plates keep the grip on non-magnetic phones.' },
    ],
    specs: [
      ['Mounting', 'Air-vent clip and dash bracket (both included)'],
      ['Rotation', '360° ball head'],
      ['Grip', 'Magnetic array; stick-on plates for non-magnetic phones'],
      ['Compatibility', 'Universal; check phone + case thickness for vent grip'],
      ['In the box', 'Mount head, vent clip, dash bracket, magnetic plates'],
    ],
    includes: 'Magnetic mount head, vent clip, dash bracket, two magnetic plates.',
    faqs: [
      { q: 'Will it hold a large phone?', a: 'Yes with the plates fitted to the case. Very thick or heavy rugged cases reduce grip — fit a plate directly to the case for those.' },
      { q: 'Does it block the air vent?', a: 'The clip sits on one vent blade; airflow shifts to adjacent blades. Most drivers do not notice a change.' },
      { q: 'Will the magnet affect my phone?', a: 'No. Modern phones are unaffected by magnets of this size; the compass recalibrates as it would with any mount.' },
    ],
  },
  {
    id: 'tech-03',
    slug: 'selfie-stick-tripod-light',
    name: 'Selfie-Stick Tripod with Light',
    tagline: 'A Bluetooth tripod, a fill light and an extendable stick in one pocketable wand for creators.',
    cat: 'tech',
    demo: 'tripod',
    prices: { IN: 1599, US: 21.99, UK: 19.49, EU: 20.99 },
    imgs: ['assets/products/p-selfie-1.jpg', 'assets/products/p-selfie-2.jpg'],
    blurb: 'Extends to full height, folds to a wand, lights the face and shutters the phone from the handle.',
    story: 'Three gadgets in a creator bag collapse into this one: a tabletop tripod, a handheld selfie stick and a fill light. The Bluetooth remote lives in the handle, the light offers three brightness levels, and the whole thing folds small enough for a jacket pocket. For product shots, reels and video calls that look intentional.',
    features: [
      { icon: 'spark', title: 'Fill light', text: 'Three brightness levels; tap to cycle, long-press to dim.' },
      { icon: 'magnet', title: 'Bluetooth remote', text: 'Docks in the handle; pairs in a second.' },
      { icon: 'weight', title: 'Folds flat', text: 'Collapses to wand size for a pocket or sling bag.' },
      { icon: 'shield', title: 'Stable tripod', text: 'Weighted feet keep tabletop shots level.' },
    ],
    specs: [
      ['Type', '3-in-1 selfie stick, tripod and fill light'],
      ['Extension', 'Telescopic to approx. 1.7 m (verify on sample)'],
      ['Light', 'Fill light with 3 brightness levels'],
      ['Remote', 'Bluetooth shutter remote, docks in handle'],
      ['In the box', 'Stick-tripod, remote, USB charging cable'],
    ],
    includes: 'Selfie-stick tripod, Bluetooth remote, USB charging cable.',
    faqs: [
      { q: 'Does the light need its own batteries?', a: 'No — the light and remote charge over USB. A full charge covers several shooting sessions.' },
      { q: 'Will it hold a large phone horizontally?', a: 'The clamp fits phones up to about 9 cm wide, in portrait or landscape. Very heavy cases may need the clamp at full extension.' },
      { q: 'Can I use it as a plain tripod for a video call?', a: 'Yes — fold the legs, set the light to a low level, and the tabletop stand holds the phone at eye level.' },
    ],
  },
];

export function getProduct(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function productsByCat(cat) {
  return cat ? PRODUCTS.filter((p) => p.cat === cat) : PRODUCTS;
}
