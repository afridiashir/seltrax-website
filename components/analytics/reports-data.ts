/* The admin's reports, as listed at Analytics → Reports, with sample figures for
   the same 30 days as the dashboard above it. Names, columns and headline labels
   follow apps/admin/src/features/analytics/reports in the product repo. */
export type Report = {
    name: string
    answers: string
    metric: string
    total: string
    columns: string[]
    rows: (string | number)[][]
    /** How steeply the sample line climbs. */
    trend?: number
}

const k = (n: number) => `${n < 0 ? "−" : ""}Rs ${Math.abs(n).toLocaleString("en-PK")}`

export const groups: { name: string; reports: Report[] }[] = [
    {
        name: "Sales",
        reports: [
            { name: "Total sales over time", answers: "How much did I sell, after returns and refunds?", metric: "Total sales", total: k(2546900), columns: ["Metric", "Amount"], rows: [["Gross sales", k(2612000)], ["Discounts", k(-88400)], ["Shipping", k(151200)], ["Returns", k(-121500)], ["Refunds", k(-6400)]] },
            { name: "Sales by product", answers: "Which products bring in the money?", metric: "Total sales", total: k(2546900), columns: ["Product", "Units", "Sales"], rows: [["Embroidered kurta", 148, k(739850)], ["Lawn 3-piece", 121, k(701800)], ["Khaddar shawl", 96, k(307200)], ["Leather wallet", 84, k(184800)]] },
            { name: "Sales by collection", answers: "Is the winter collection working?", metric: "Total sales", total: k(2546900), columns: ["Collection", "Units", "Sales"], rows: [["Winter", 318, k(1148300)], ["Women", 274, k(986400)], ["Men", 139, k(298700)], ["Accessories", 84, k(184800)]] },
            { name: "Coupon & discount usage", answers: "Which codes get used, and what do they cost me?", metric: "Total discounts", total: k(88400), columns: ["Code", "Uses", "Discount", "Sales"], rows: [["WINTER10", 131, k(46200), k(415800)], ["WELCOME", 74, k(22200), k(214600)], ["EID500", 40, k(20000), k(139100)]] },
            { name: "Average order value", answers: "Are customers spending more on each order?", metric: "Average order value", total: k(3087), columns: [], rows: [], trend: 0.2 },
            { name: "Sales by payment gateway", answers: "How do my customers pay?", metric: "Total sales", total: k(2546900), columns: ["Gateway", "Orders", "Sales"], rows: [["Cash on delivery", 781, k(2317700)], ["Bank transfer", 65, k(229200)]] },
        ],
    },
    {
        name: "Finance",
        reports: [
            { name: "Profit", answers: "What did I keep in the end?", metric: "Profit", total: k(1195350), columns: ["Metric", "Amount"], rows: [["Net revenue", k(2674800)], ["Returns and refunds", k(-127900)], ["Cost of goods sold", k(-1402600)], ["Cost of restocked returns", k(61300)], ["Return charges", k(-10250)]] },
            { name: "Profit by order", answers: "Which orders made money, and which lost it?", metric: "Net profit", total: k(1195350), columns: ["Order", "Sales", "Cost", "Return charge", "Net profit"], rows: [["#1042", k(4999), k(-2800), k(0), k(2199)], ["#1041", k(3200), k(-1750), k(0), k(1450)], ["#1037", k(0), k(0), k(-250), k(-250)]] },
            { name: "Return costs", answers: "What do returned parcels cost me?", metric: "Total return costs", total: k(10250), columns: ["Received", "Order", "Order total", "Return cost"], rows: [["13 Dec", "#1037", k(2950), k(250)], ["12 Dec", "#1029", k(5400), k(300)], ["10 Dec", "#1018", k(3200), k(250)]], trend: 0 },
            { name: "Gross profit summary", answers: "What is left of my sales after discounts and returns?", metric: "Gross profit", total: k(2385450), columns: ["Metric", "Amount"], rows: [["Revenue", k(2612000)], ["Discounts", k(-88400)], ["Returns", k(-121500)], ["Refunds", k(-6400)], ["Return costs", k(-10250)]] },
            { name: "Refunds over time", answers: "How much did I give back, and why?", metric: "Total refunded", total: k(6400), columns: ["Reason", "Refunds", "Amount"], rows: [["Wrong size", 2, k(3200)], ["Damaged item", 1, k(3200)]], trend: 0 },
            { name: "Shipping revenue", answers: "How much did customers pay for delivery?", metric: "Shipping revenue", total: k(151200), columns: ["Shipping rate", "Orders", "Shipping"], rows: [["Standard delivery", 704, k(140800)], ["Same city", 104, k(10400)], ["Free delivery", 38, k(0)]] },
            { name: "Tax collected", answers: "How much tax did I collect?", metric: "Tax collected", total: k(0), columns: ["Tax rule", "Orders", "Tax"], rows: [["No tax set", 846, k(0)]], trend: 0 },
        ],
    },
    {
        name: "Orders",
        reports: [
            { name: "Orders over time", answers: "Which days were the busiest?", metric: "Total orders", total: "896", columns: ["Day", "Orders", "Total"], rows: [["14 Dec", 41, k(126800)], ["13 Dec", 38, k(117300)], ["12 Dec", 36, k(109900)]] },
            { name: "Orders by status", answers: "Where are all my orders right now?", metric: "Total orders", total: "896", columns: ["Status", "Orders"], rows: [["Delivered", 702], ["Shipped", 82], ["Cancelled", 41], ["Returned", 38], ["Confirmed", 24], ["Pending", 9]] },
            { name: "Orders by payment status", answers: "Which orders have been paid for?", metric: "Total orders", total: "896", columns: ["Payment status", "Orders"], rows: [["Paid", 714], ["Pending", 179], ["Refunded", 3]] },
        ],
    },
    {
        name: "Operations",
        reports: [
            { name: "Fulfillment time", answers: "How long do we take to send an order?", metric: "Average fulfillment time", total: "19.4 hours", columns: ["Day", "Fulfilled", "Avg hours"], rows: [["14 Dec", 33, 17.2], ["13 Dec", 35, 18.9], ["12 Dec", 29, 21.6]], trend: -0.2 },
            { name: "Cancellation report", answers: "How many orders are being cancelled?", metric: "Cancelled orders", total: "41", columns: ["Day", "Cancellations", "Value"], rows: [["14 Dec", 2, k(6100)], ["13 Dec", 1, k(3200)], ["12 Dec", 3, k(9450)]], trend: -0.1 },
            { name: "Shipping rate performance", answers: "Which delivery option do customers choose?", metric: "Orders shipped", total: "846", columns: ["Shipping rate", "Orders", "Sales"], rows: [["Standard delivery", 704, k(2093700)], ["Same city", 104, k(277100)], ["Free delivery", 38, k(241200)]] },
        ],
    },
    {
        name: "Customers",
        reports: [
            { name: "New customers over time", answers: "Are new people finding my shop?", metric: "New customers", total: "574", columns: ["Day", "Customers"], rows: [["14 Dec", 27], ["13 Dec", 24], ["12 Dec", 22]] },
            { name: "Customers by location", answers: "Which cities do my customers live in?", metric: "New customers", total: "574", columns: ["Location", "Customers"], rows: [["Karachi", 168], ["Lahore", 151], ["Islamabad", 72], ["Faisalabad", 54], ["Multan", 39]] },
            { name: "Repeat vs one-time buyers", answers: "Do people come back and buy again?", metric: "Repeat buyers", total: "187", columns: ["Buyer type", "Customers", "Share"], rows: [["One-time", 574, "75.4%"], ["Repeat", 187, "24.6%"]] },
            { name: "Top customers by spend", answers: "Who are my best customers?", metric: "Customer sales", total: k(2546900), columns: ["Customer", "Orders", "Spend"], rows: [["Hina Raza", 5, k(24300)], ["Bilal Ahmed", 4, k(19800)], ["Sadia Khan", 4, k(17250)]] },
            { name: "Marketing consent", answers: "Who can I send offers to?", metric: "Email opt-in rate", total: "41%", columns: ["Channel", "Opted in", "Customers", "Rate"], rows: [["Email", 312, 761, "41%"], ["SMS", 487, 761, "64%"]], trend: 0.1 },
        ],
    },
    {
        name: "Products",
        reports: [
            { name: "Top products by revenue", answers: "What should I stock more of?", metric: "Product sales", total: k(2546900), columns: ["Product", "Units", "Sales"], rows: [["Embroidered kurta", 148, k(739850)], ["Lawn 3-piece", 121, k(701800)], ["Khaddar shawl", 96, k(307200)]] },
            { name: "Products sold over time", answers: "How many pieces went out?", metric: "Units sold", total: "1,014", columns: ["Product", "Units", "Sales"], rows: [["Embroidered kurta", 148, k(739850)], ["Lawn 3-piece", 121, k(701800)], ["Khaddar shawl", 96, k(307200)]] },
            { name: "Variant performance", answers: "Which size and colour sells?", metric: "Variant sales", total: k(2546900), columns: ["Variant", "SKU", "Units", "Sales", "Stock"], rows: [["Kurta, indigo, M", "EK-IN-M", 62, k(309900), 14], ["Kurta, indigo, L", "EK-IN-L", 47, k(234950), 6], ["Kurta, rust, M", "EK-RU-M", 39, k(194950), 21]] },
            { name: "Low stock alert", answers: "What is about to run out?", metric: "Low-stock variants", total: "3", columns: ["Product", "Variant", "Stock"], rows: [["Khaddar shawl", "Maroon", 2], ["Leather wallet", "Brown", 4], ["Embroidered kurta", "Indigo, L", 6]], trend: -0.3 },
            { name: "Product status breakdown", answers: "How many products are live, and how many are still drafts?", metric: "Products created", total: "23", columns: ["Status", "Products"], rows: [["Active", 17], ["Draft", 4], ["Archived", 2]], trend: 0 },
        ],
    },
]

export const reportCount = groups.reduce((n, g) => n + g.reports.length, 0)
