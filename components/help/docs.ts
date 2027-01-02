/* Help centre documentation. Sections order the sidebar; each article becomes a
   page at /help/[slug] and a sitemap entry. Add an article by appending it to
   `articles` and listing its slug in a section.

   The steps describe the product as the rest of the site presents it — check
   each menu path against the live dashboard before publishing. */

export type Block =
    | { type: "h2"; text: string }
    | { type: "p"; text: string }
    | { type: "steps"; items: string[] }
    | { type: "list"; items: string[] }
    | { type: "note"; tone: "tip" | "warn"; text: string }
    /* An input where the reader types their store address and copies the
       resulting `https://<address><path>` link. */
    | { type: "feedlink"; path: string }
    /* A YouTube video, by its id (the part after /embed/). */
    | { type: "video"; id: string; title: string }

export type Article = {
    slug: string
    title: string
    summary: string
    minutes: number
    body: Block[]
    related?: { label: string; href: string }
}

export const sections: { key: string; title: string; articles: string[] }[] = [
    { key: "start", title: "Getting started", articles: ["welcome", "create-your-store", "add-your-first-product", "choose-a-design", "publish-your-store"] },
    { key: "selling", title: "Selling & orders", articles: ["set-up-cash-on-delivery", "customise-checkout-fields", "manage-orders", "confirm-orders"] },
    { key: "shipping", title: "Shipping", articles: ["connect-a-courier", "book-couriers-and-print-labels", "tracking-and-returns"] },
    { key: "store", title: "Store & design", articles: ["page-builder-basics", "connect-your-domain", "connect-claude"] },
    { key: "growth", title: "Growth", articles: ["analytics-overview", "connect-marketing-tools", "connect-tiktok"] },
    { key: "account", title: "Team & account", articles: ["add-staff-accounts", "use-the-mobile-app", "migrate-your-store"] },
]

export const articles: Article[] = [
    {
        slug: "welcome",
        title: "Welcome to Seltrax",
        summary: "What Seltrax is, what's included, and how to find your way around these docs.",
        minutes: 2,
        body: [
            { type: "p", text: "Seltrax is an ecommerce platform for sellers in Pakistan. Your storefront, a cash-on-delivery checkout, courier booking, order management, analytics and team access are all part of one plan — there are no apps or plugins to install." },
            { type: "h2", text: "What's included" },
            { type: "list", items: ["Hosting, SSL, backups and updates", "Ready-made store designs and a page builder", "A one-page, COD-first checkout", "TCS, Leopards and M&P courier integrations", "Analytics, including delivered revenue", "Unlimited staff accounts and the Android app"] },
            { type: "h2", text: "How these docs are organised" },
            { type: "p", text: "Start with Getting started to set up and publish your store. The other sections follow the life of an order — selling, shipping, then growing and running the business with your team." },
            { type: "note", tone: "tip", text: "Prefer a walkthrough? Book a demo and the team will set up a sample store with you." },
        ],
    },
    {
        slug: "create-your-store",
        title: "Create your store",
        summary: "Sign up, name your store and get your free store address.",
        minutes: 2,
        body: [
            { type: "p", text: "Creating a store takes a couple of minutes and doesn't need a credit card." },
            { type: "h2", text: "Sign up" },
            { type: "steps", items: ["Go to the sign-up page and enter your phone number or email and a password.", "Enter your store name. This is what customers see in the header and in messages.", "Upload a logo if you have one — you can add or change it later.", "Your store gets a free address straight away, so you can preview it and share it before connecting a domain."] },
            { type: "h2", text: "Next steps" },
            { type: "p", text: "With the store created, add your first product and choose a design. You can publish as soon as both are done." },
        ],
        related: { label: "Launch in minutes", href: "/launch" },
    },
    {
        slug: "add-your-first-product",
        title: "Add your first product",
        summary: "Add photos, price, variants and stock for a product.",
        minutes: 3,
        body: [
            { type: "h2", text: "Create a product" },
            { type: "steps", items: ["Open Products and choose Add product.", "Enter a title and description.", "Upload photos. Images are resized and optimised automatically, so upload the best quality you have.", "Set the price, and a compare-at price if the item is on sale.", "Add stock quantity and a SKU if you track them.", "Save. The product appears on your store once it's published."] },
            { type: "h2", text: "Add variants" },
            { type: "p", text: "If a product comes in sizes or colours, add them as options. Each combination can have its own price, SKU and stock." },
            { type: "note", tone: "tip", text: "Use square (1:1) or portrait (4:5) photos so product grids line up neatly on phones." },
            { type: "h2", text: "Adding many products" },
            { type: "p", text: "For a large catalogue, import products from a CSV file, or bring them across from Shopify or WooCommerce instead of adding them one by one." },
        ],
        related: { label: "Migrate your store", href: "/help/migrate-your-store" },
    },
    {
        slug: "choose-a-design",
        title: "Choose a design",
        summary: "Pick a ready-made design and change its colours, fonts and sections.",
        minutes: 2,
        body: [
            { type: "h2", text: "Pick a starting point" },
            { type: "steps", items: ["Open Store design.", "Browse the designs by category and preview any of them.", "Apply the one closest to your brand."] },
            { type: "h2", text: "Make it yours" },
            { type: "p", text: "Every design is a starting point. Change colours and fonts, then use the page builder to add, reorder or remove sections on any page." },
            { type: "note", tone: "tip", text: "Switching designs keeps your products, orders and settings — only the look changes." },
        ],
        related: { label: "Browse designs", href: "/designs" },
    },
    {
        slug: "publish-your-store",
        title: "Publish your store",
        summary: "Check the essentials, go live and share your link.",
        minutes: 2,
        body: [
            { type: "h2", text: "Before you publish" },
            { type: "list", items: ["At least one product with a photo and price", "Delivery fees set up", "A courier connected, if you want to book from Seltrax", "Your contact details and policies filled in"] },
            { type: "h2", text: "Go live" },
            { type: "steps", items: ["Preview your store on your phone.", "Place a test order using cash on delivery.", "Choose Publish.", "Share your store link on Instagram, WhatsApp and Facebook."] },
            { type: "note", tone: "tip", text: "You can keep using the free store address, or connect your own domain at any time." },
        ],
        related: { label: "Connect your domain", href: "/help/connect-your-domain" },
    },
    {
        slug: "connect-claude",
        title: "Connect your store to Claude",
        summary: "Add Seltrax as a connector in Claude, then ask for changes in your own words.",
        minutes: 3,
        body: [
            { type: "p", text: "Once connected, Claude can change your pages, design and menus, and add or edit products and collections. It can't see your orders, customers, couriers, billing or settings." },
            { type: "h2", text: "Connect it" },
            { type: "steps", items: ["In Claude, open Settings → Connectors and choose Add custom connector.", "Name it Seltrax and paste https://api.seltrax.com/mcp", "Choose Connect and sign in to Seltrax.", "Pick the store and choose Allow access. Only the store's owner and admins can do this."] },
            { type: "note", tone: "warn", text: "Changes to your live pages and products show on your store straight away. A deleted product can't be brought back." },
            { type: "h2", text: "Put a design back" },
            { type: "p", text: "A copy of your design is saved before Claude's first design change in each session. To go back to it, open Website and choose Restore a previous design. Products and prices aren't part of the copy." },
            { type: "h2", text: "Disconnect" },
            { type: "p", text: "Open Settings → Connected apps and choose Disconnect. Claude loses access to the store at once." },
        ],
        related: { label: "Run your store with AI", href: "/ai" },
    },
    {
        slug: "set-up-cash-on-delivery",
        title: "Set up cash on delivery",
        summary: "Turn on cash on delivery, set your delivery charges and add online payments.",
        minutes: 3,
        body: [
            { type: "p", text: "Add cash on delivery as a payment method, and customers can choose it at checkout." },
            { type: "steps", items: ["Open Settings → Payment Methods.", "Add Cash on Delivery (COD) from the manual methods and save."] },
            { type: "h2", text: "Set your delivery charges" },
            { type: "steps", items: ["Open Settings → Shippings & Delivery.", "Add a rate with a name and a price.", "If you like, limit it by order price or weight, for example free delivery above Rs 5,000.", "Save. The charge is shown in the checkout total before the customer places the order."] },
            { type: "h2", text: "Online payments" },
            { type: "p", text: "You can offer online payments and a bank deposit next to cash on delivery. A paid order goes to the courier with nothing to collect." },
            { type: "note", tone: "warn", text: "Showing all fees up front reduces refused parcels — customers who are surprised by the total at the door are more likely to refuse." },
        ],
        related: { label: "How cash on delivery works", href: "/cash-on-delivery" },
    },
    {
        slug: "customise-checkout-fields",
        title: "Customise checkout fields",
        summary: "Make fields required, optional or hidden, and add your own.",
        minutes: 2,
        body: [
            { type: "h2", text: "Change a field" },
            { type: "steps", items: ["Open Settings → Checkout.", "For each field, choose Required, Optional or Hidden.", "Save, then preview the checkout on your phone."] },
            { type: "note", tone: "tip", text: "Name and phone are always required — a COD order can't be delivered without them." },
            { type: "h2", text: "Add a custom field" },
            { type: "p", text: "Add a text field, dropdown or checkbox — for example a delivery time or a gift message — and mark it required or optional. The answer is saved on the order." },
        ],
        related: { label: "Frictionless checkout", href: "/checkout" },
    },
    {
        slug: "manage-orders",
        title: "Manage orders",
        summary: "Order stages, the order record, and bulk actions.",
        minutes: 3,
        body: [
            { type: "h2", text: "Order stages" },
            { type: "list", items: ["New — placed, waiting for you to confirm", "To ship — confirmed, not with a courier yet", "On the way — shipped", "Delivered — the customer has it", "Returns — coming back, or back with you", "Cancelled — cancelled or refunded"] },
            { type: "h2", text: "Work in bulk" },
            { type: "steps", items: ["Open Orders and pick the To ship tab.", "Tick the orders you want to send.", "Choose Book with courier, check each row and book them together.", "Print all the airway bills in one file."] },
            { type: "h2", text: "The order record" },
            { type: "p", text: "Open any order to see the customer, items, totals, courier, payment and a timeline of what happened and when." },
        ],
        related: { label: "Orders", href: "/orders" },
    },
    {
        slug: "confirm-orders",
        title: "Confirm orders before dispatch",
        summary: "Use confirmation to stop fake and impulse COD orders from shipping.",
        minutes: 2,
        body: [
            { type: "p", text: "Confirming an order before you ship it is the most effective way to cut refused parcels." },
            { type: "h2", text: "Ways to confirm" },
            { type: "list", items: ["Message the customer on WhatsApp from the orders list, with their name and order number already typed", "Call the number on the order", "When they say yes, open the order and choose Confirm Order"] },
            { type: "h2", text: "New and returning customers" },
            { type: "p", text: "The orders list shows whether it's someone's first order or their third, so you know who to check more carefully." },
            { type: "note", tone: "tip", text: "An order that hasn't gone out after 2 days is marked as waiting. Use the Waiting too long filter to find them." },
        ],
    },
    {
        slug: "connect-a-courier",
        title: "Connect a courier",
        summary: "Add your TCS, Leopards or M&P account to book from Seltrax.",
        minutes: 2,
        body: [
            { type: "p", text: "You use your own courier account and rates. Connect it once and bookings go through it from Seltrax." },
            { type: "h2", text: "Connect your account" },
            { type: "steps", items: ["Open Settings → Couriers.", "Choose TCS, Leopards or M&P.", "Enter your courier account details and save.", "Set a default courier, or add rules by city or weight if you use more than one."] },
            { type: "note", tone: "tip", text: "Book a test order after connecting to confirm the details are correct." },
        ],
        related: { label: "Courier integrations", href: "/integrations#shipping" },
    },
    {
        slug: "book-couriers-and-print-labels",
        title: "Book couriers and print labels",
        summary: "Book confirmed orders in bulk and print labels with the COD amount.",
        minutes: 3,
        body: [
            { type: "h2", text: "Book orders" },
            { type: "steps", items: ["Open Orders → Confirmed.", "Select the orders to ship.", "Choose Dispatch and pick the courier.", "Consignment numbers are saved on each order and sent to the customer."] },
            { type: "h2", text: "Print labels" },
            { type: "p", text: "Print labels for the booked orders in thermal or A4 format. Each label shows the customer's address and phone, the COD amount and the consignment barcode." },
            { type: "note", tone: "warn", text: "If a booking fails — for example a city the courier doesn't serve — the reason shows on that order. Fix it and retry; the rest of the batch isn't held up." },
        ],
        related: { label: "Courier dispatch", href: "/courier-dispatch" },
    },
    {
        slug: "tracking-and-returns",
        title: "Tracking and returns",
        summary: "Follow parcels to delivery and handle refused or returned orders.",
        minutes: 2,
        body: [
            { type: "h2", text: "Tracking" },
            { type: "p", text: "Courier scans update the order automatically. The customer gets a tracking link, and you see every parcel's stage on the orders screen." },
            { type: "h2", text: "Exceptions" },
            { type: "p", text: "Attempted deliveries and refused parcels raise an alert, so you can call the customer before the courier returns the parcel." },
            { type: "h2", text: "Returns" },
            { type: "steps", items: ["A returned parcel moves the order to Returned.", "The items go back into stock.", "The customer's refusal count increases, and future orders are flagged."] },
        ],
    },
    {
        slug: "page-builder-basics",
        title: "Page builder basics",
        summary: "Add, reorder and edit sections on any page.",
        minutes: 3,
        body: [
            { type: "h2", text: "Edit a page" },
            { type: "steps", items: ["Open Store design → Pages and choose a page, or create a new one.", "Add a section from the library, or start from a pre-designed section.", "Drag sections to reorder them.", "Select a section to change its content, colours, spacing and layout.", "Preview on phone and desktop, then publish."] },
            { type: "h2", text: "Per-device settings" },
            { type: "p", text: "Show or hide a section on phones or desktop, and set different column counts for each." },
            { type: "note", tone: "tip", text: "Duplicate a page to create a campaign landing page quickly." },
        ],
        related: { label: "Page builder", href: "/page-builder" },
    },
    {
        slug: "connect-your-domain",
        title: "Connect your domain",
        summary: "Point your own domain at your Seltrax store.",
        minutes: 3,
        body: [
            { type: "steps", items: ["Open Settings → Domains and enter your domain.", "Copy the DNS records shown.", "Add them at your domain registrar.", "Wait for DNS to update — usually minutes, sometimes a few hours.", "SSL is set up automatically once the domain connects."] },
            { type: "note", tone: "warn", text: "If you're moving from another platform, connect the domain last, after you've checked your imported store." },
        ],
        related: { label: "Migrate your store", href: "/help/migrate-your-store" },
    },
    {
        slug: "analytics-overview",
        title: "Analytics overview",
        summary: "Understand sales, traffic, returns and profit.",
        minutes: 3,
        body: [
            { type: "h2", text: "The overview" },
            { type: "p", text: "Analytics shows gross and net sales, orders, delivered orders, returning customers and average order value for the dates you pick. Orders still waiting to be confirmed are shown separately." },
            { type: "h2", text: "The funnel" },
            { type: "p", text: "Follow visitors from session to product view, cart, checkout, order and delivery, and see where they drop off." },
            { type: "h2", text: "Live View, Traffic and Reports" },
            { type: "list", items: ["Live View: who is on your store right now, and from which city", "Traffic: where visitors came from and which pages they opened", "Reports: 29 reports on sales, profit, orders, customers and products"] },
            { type: "note", tone: "tip", text: "Add a cost price to your products. Without it, the profit reports can't take off what the goods cost you." },
        ],
        related: { label: "Analytics", href: "/analytics" },
    },
    {
        slug: "connect-marketing-tools",
        title: "Connect marketing tools",
        summary: "Add the Meta Pixel, TikTok Pixel and Google Analytics 4.",
        minutes: 2,
        body: [
            { type: "steps", items: ["Open Integrations from the admin menu.", "Click Connect on the tool's card — for example Meta Pixel.", "Paste the ID from that tool's dashboard, leave Active on and save.", "Use the tool's own test or real-time view to confirm data arrives."] },
            { type: "p", text: "Integrations load after your page is usable, so they don't slow your store down." },
        ],
        related: { label: "All integrations", href: "/integrations" },
    },
    {
        slug: "connect-tiktok",
        title: "Connect TikTok to your store",
        summary: "Add your TikTok Pixel to measure ad sales, then fill a TikTok catalog from your product feed.",
        minutes: 8,
        body: [
            { type: "p", text: "TikTok keeps two things separate, and product ads need both. The TikTok Pixel tells TikTok what shoppers do on your store — viewing a product, adding to cart, buying. The product catalog holds your products inside TikTok, so ads can show the exact items a shopper looked at." },
            { type: "video", id: "ZEhTszUv_Vc", title: "How to Integrate TikTok Pixel with Seltrax Ecommerce Website" },
            { type: "h2", text: "Before you start" },
            { type: "list", items: ["A TikTok Ads Manager account at ads.tiktok.com — it's free to create.", "Access to your Seltrax admin as the store owner or an admin.", "Your store address — the one your store opens on, like yourstore.seltrax.com or your own domain."] },
            { type: "note", tone: "tip", text: "Using your own domain? Check it shows Connected under Settings → Domains first. TikTok can only read your products from an address that opens your store." },
            { type: "h2", text: "Part 1: Add your TikTok Pixel" },
            { type: "steps", items: ["In TikTok Ads Manager, open Tools → Events (some accounts show Assets → Events).", "Choose Web Events, then Set up web events, and name the pixel.", "When TikTok asks how to connect, choose to set it up manually — Seltrax installs the code for you.", "Copy the Pixel ID: letters and numbers starting with C. You don't need the block of pixel code.", "In your Seltrax admin, open Integrations, find TikTok Pixel and click Connect.", "Paste the ID into Pixel ID, make sure Active is on, and click Save. The card now shows Connected."] },
            { type: "p", text: "The pixel now runs on every page, including checkout and the order confirmation page. Seltrax sends these events for you, with products, prices, order value and your currency:" },
            { type: "list", items: ["PageView — a shopper opens any page", "ViewContent — opens a product page", "AddToCart — adds a product to the cart", "InitiateCheckout — starts checkout", "AddPaymentInfo — chooses a payment method", "CompletePayment — places an order", "Contact — taps the WhatsApp chat button"] },
            { type: "h2", text: "Check that the pixel works" },
            { type: "list", items: ["TikTok Pixel Helper: install this free Chrome extension, open your store and click it. You should see your Pixel ID and a PageView. Open a product and add it to the cart to see ViewContent and AddToCart.", "Events Manager: open your pixel under Tools → Events → Web Events and use Test events. Browse your store and the events appear within a few minutes."] },
            { type: "note", tone: "warn", text: "Ad blockers and privacy browsers block the pixel. Test in a normal window with them turned off." },
            { type: "h2", text: "Part 2: Add your products to a TikTok catalog" },
            { type: "p", text: "The pixel reports what shoppers do but never uploads products. For that, you give TikTok your store's product feed link. TikTok reads it on a schedule, so new products, prices and stock reach TikTok on their own." },
            { type: "p", text: "Every Seltrax store already has a feed — nothing to switch on. The link is your store address followed by /feeds/tiktok.xml, for example https://yourstore.com/feeds/tiktok.xml. Open it in your browser to check it: you'll see product data and a line near the top such as \"42 products; 3 skipped for a missing title, image or price\". Type your store address below to get your link." },
            { type: "feedlink", path: "/feeds/tiktok.xml" },
            { type: "steps", items: ["In TikTok Ads Manager, open Assets → Catalogs (or Tools → Catalogs), click Create catalog and choose E-commerce.", "Name it, choose your target country or region, and set the currency to your store's currency, for example PKR. Click Create.", "Open the catalog, choose Add products, then Data feed (it may be called Scheduled feed).", "Paste your feed link, set the update schedule to Daily, and leave username and password empty — your feed is public, like your store.", "Click Upload or Confirm. The first import takes from a few minutes to an hour.", "In the catalog, open Event sources (it may sit under Catalog settings), click Connect, choose the pixel from Part 1 and save."] },
            { type: "note", tone: "warn", text: "Feed prices are in your store's currency. A catalog set to a different currency causes import errors." },
            { type: "p", text: "There's nothing to map in the last step: Seltrax uses the same product IDs in pixel events and in the feed, so TikTok matches them automatically. Then create a Catalog Sales or Product Shopping campaign in TikTok Ads Manager and choose this catalog." },
            { type: "h2", text: "What goes into the feed" },
            { type: "p", text: "A product is included when it is Active (not Draft or Archived), its publish date has passed, and it has a title, at least one image and a price above 0. Products missing any of these are left out so they don't cause errors in TikTok." },
            { type: "list", items: ["Title: the product title, up to 100 characters.", "Description: the product description as plain text, or the title if there is none.", "Price and sale price: a sale price is sent only when it's lower than the price.", "Images: the main image plus up to 10 more.", "Availability: In stock or Out of stock, from your inventory.", "Brand: the product's Vendor, or your store name.", "Product type: the product's Product type, when set.", "Link: the product's page on your store."] },
            { type: "note", tone: "tip", text: "Fill in Vendor and Product type on your products — TikTok uses them to approve and target products. Changes reach the feed within about an hour, and TikTok picks them up at its next scheduled update." },
            { type: "h2", text: "Troubleshooting" },
            { type: "list", items: ["Pixel Helper finds no pixel: check Active is on under Integrations → TikTok Pixel and that the Pixel ID has no spaces and starts with C. Turn off ad blockers and reload.", "PageView works but there's no CompletePayment: it's sent when the order confirmation page opens. Place a test order and let that page load fully. For online payments, finish paying and return to the store.", "The feed link says \"Store not found\": that address isn't your store's. Use the address your store opens on, and for your own domain check it shows Connected under Settings → Domains.", "The feed shows 0 products: your products are probably Draft, or have no image or price. Make at least one Active with an image and a price, then wait up to an hour.", "TikTok rejected some products: open the catalog's Issues or Diagnostics tab. Common causes are a missing brand (fill in Vendor), images that are too small, or a category TikTok restricts.", "Prices look wrong in TikTok: make sure the catalog currency matches your store currency.", "TikTok shows an old version of a product: the feed updates within an hour and TikTok re-reads it on its schedule. You can also run an update by hand from the catalog's feed settings."] },
            { type: "h2", text: "Good to know" },
            { type: "list", items: ["Meta uses the same kind of feed: your store also has /feeds/meta.xml for Meta Commerce Manager, with the same products.", "TikTok Shop is separate. This guide connects TikTok ads to your Seltrax store, and shoppers buy on your store. TikTok Shop, where people buy inside the TikTok app, is set up in TikTok Seller Center.", "To turn it off, open Integrations → TikTok Pixel, switch Active off and save. To stop sending products, delete the data feed in your TikTok catalog."] },
        ],
        related: { label: "TikTok Pixel integration", href: "/integrations/tiktok-pixel" },
    },
    {
        slug: "add-staff-accounts",
        title: "Add staff accounts",
        summary: "Invite your team and control what each person can access.",
        minutes: 2,
        body: [
            { type: "h2", text: "Invite someone" },
            { type: "steps", items: ["Open Settings → Staff and choose Add staff.", "Enter their email.", "Choose Staff and pick a role. If you have no roles yet, create one first. The owner can also choose Admin.", "If they already use Seltrax they're added right away. Otherwise they get an email invite, open for 14 days, and join once they create an account with that email and confirm it."] },
            { type: "h2", text: "Roles" },
            { type: "p", text: "A role is a list of the areas someone can open, such as Orders, Products or Analytics. In Settings → Staff → Roles, start from a ready-made role or tick the areas yourself. Give a packer only Orders, for example, and they won't see your dashboard or reports. Changes apply straight away to everyone with that role. Billing, domains and staff are never part of a role." },
            { type: "note", tone: "tip", text: "Removing someone ends their access to your store straight away, in the dashboard and in the app. Their own Seltrax account stays." },
        ],
        related: { label: "Staff accounts", href: "/staff-accounts" },
    },
    {
        slug: "use-the-mobile-app",
        title: "Use the mobile app",
        summary: "Manage orders and see sales from the Android app.",
        minutes: 2,
        body: [
            { type: "steps", items: ["Install the Seltrax app on your Android phone.", "Sign in with your store login.", "Turn on notifications to hear about new orders."] },
            { type: "p", text: "The app shows sales, sessions, conversion and the funnel, and lets you confirm and dispatch orders on the go. Staff see only what their role allows." },
        ],
        related: { label: "Mobile app", href: "/mobile-app" },
    },
    {
        slug: "migrate-your-store",
        title: "Migrate from Shopify or WooCommerce",
        summary: "Import products, customers and orders and switch without downtime.",
        minutes: 4,
        body: [
            { type: "h2", text: "Import your data" },
            { type: "steps", items: ["Create your Seltrax store.", "Open Settings → Import and choose Shopify or WooCommerce.", "Connect your old store with read-only access, or upload its CSV exports.", "Choose what to import: products, images, customers, orders, pages and redirects.", "Start the import. Your old store keeps selling while it runs."] },
            { type: "h2", text: "Check and switch" },
            { type: "steps", items: ["Spot-check products, prices and stock.", "Pick a design and set up checkout and couriers.", "Place a test COD order.", "Connect your domain — redirects go live so old links keep working."] },
            { type: "note", tone: "warn", text: "Themes and app settings don't transfer. Rebuild pages with a design and the page builder." },
        ],
        related: { label: "Migration overview", href: "/migrate" },
    },
]

export const bySlug = (slug: string) => articles.find((a) => a.slug === slug)
export const sectionOf = (slug: string) => sections.find((s) => s.articles.includes(slug))

/* Reading order across all sections, for previous / next links. */
export const ordered = sections.flatMap((s) => s.articles.map(bySlug).filter(Boolean) as Article[])

export const headingId = (text: string) =>
    text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
