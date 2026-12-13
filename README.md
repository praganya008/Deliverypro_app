# DeliveryPro — Food Delivery & Logistics Management Platform

DeliveryPro is a responsive, client-side Food Delivery and Logistics Management SaaS dashboard built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript**, using **Chart.js** for analytics, **Font Awesome** for icons, and **LocalStorage** for persistent state.

> **Disclaimer:** Authentication, GPS/location tracking, route distances, and payment settlements are simulated locally in the browser for demonstration and educational purposes.

---

## Project File Structure

```text
DeliveryPro/
├── index.html   # Semantic HTML5 layout for all 11 modules, modals, and drawers
├── style.css    # Design tokens, light/dark themes, responsive grid & table styles
├── script.js    # Vanilla JS state manager, LocalStorage persistence, CRUD, charts, CSV
└── README.md    # Setup, module guide, testing checklist, and deployment guide
```

---

## 1. How to Run the Website

1. **VS Code Live Server (Recommended for local HTML/CSS/JS):**
   - Open the project folder in VS Code.
   - Install the **Live Server** extension (`ritwickdey.LiveServer`).
   - Right-click `index.html` and select **Open with Live Server**.
2. **Using Python or Node Static Server:**
   ```bash
   # Python 3
   python3 -m http.server 3000
   ```
   Open `http://localhost:3000` in your browser.
3. **Using Vite (if installed in workspace):**
   ```bash
   npm install
   npm run dev
   ```

---

## 2. How Each Module Works

- **A. Admin Dashboard:** Computes live KPIs (Total Orders, Revenue in ₹, Active Deliveries, Registered Customers, Available Partners), renders three Chart.js visualizations (Revenue & Order Trend, Order Status Breakdown, Delivery Partner Performance), and lists recent orders with quick tracking links.
- **B. Order Management:** Full Create, Read, Update, Delete (CRUD) with form validation, search, status tabs, sorting, and inline status dropdowns. Updating an order status automatically syncs LocalStorage, dashboard analytics, delivery partner availability, live tracking progress, and notifications.
- **C. Restaurant Management:** Add, edit, delete, and search partner kitchens across Indian cities, and toggle live Open/Closed availability.
- **D. Delivery Partner Management:** Add, edit, delete, and filter fleet riders (`Available`, `On Delivery`, `Break`, `Offline`), plus directly assign riders to active orders.
- **E. Live Order Tracking:** Displays an interactive 4-step order status timeline, assigned partner details, dynamic ETA, and an SVG simulated route visualization with an **Advance Status** control.
- **F. Route Optimization:** Load an active order or select custom Indian metro pickup/drop zones, vehicle type, and traffic conditions to compare Standard vs. Optimized arterial routes and apply the optimized ETA back to the order.
- **G. Payment Management:** Filter transactions by payment method (`UPI`, `Credit Card`, `Cash on Delivery`, `Net Banking`, `Mobile Wallet`) or status (`Paid`, `Pending`, `Failed`, `Refunded`), update statuses, and process simulated refunds with confirmation dialogs.
- **H. Customer Management:** Full CRUD for customer profiles with search, sorting by spend/orders, and a dedicated **Order History** modal for each customer.
- **I. Reviews & Ratings:** View average ratings, filter reviews by Restaurant or Delivery Partner, and submit new star-rated reviews that automatically recalculate target ratings.
- **J. Reports & Analytics:** Restaurant and Delivery Partner performance tables paired with Chart.js graphs and one-click **CSV downloads** (`Orders`, `Revenue/Payments`, `Restaurants`, `Delivery Partners`).
- **K. Login & Registration (Simulated):** Switch between **Admin**, **Restaurant**, **Delivery Partner**, and **Customer** roles using 1-click demo accounts or register a new simulated account stored in LocalStorage.

---

## 3. How to Test the Functionality

1. **Test CRUD & Persistence:** Create a new order via **New Order**, refresh the browser (`F5`), and verify the order and linked payment remain saved in LocalStorage.
2. **Test Status Synchronization:** Change an order's status from `Preparing` to `Out for Delivery`, then open **Live Tracking** and **Notifications** to confirm the timeline, simulated rider pin, partner status, and alert updated automatically.
3. **Test Reviews Recalculation:** Add a 5-star review in **Reviews & Ratings** and check that the target restaurant or partner's average rating updates.
4. **Test CSV Export:** Click **Export Orders CSV** or the report CSV buttons in **Reports & Analytics** to verify `.csv` files download cleanly.
5. **Test Dark Mode & Responsiveness:** Toggle the moon/sun button in the top bar and resize the browser window to mobile width to test the slide-out hamburger menu.
6. **Reset Sample Data:** Click the reset icon (`↺`) in the sidebar footer anytime to restore the original 12 orders, 6 restaurants, 6 partners, 10 customers, 12 payments, and 7 reviews.

---

## 4. How to Deploy (GitHub Pages or Netlify)

### Option A: GitHub Pages
1. Push `index.html`, `style.css`, `script.js`, and `README.md` to a GitHub repository.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

### Option B: Netlify
1. Log in to [Netlify](https://app.netlify.com/).
2. Drag and drop the `DeliveryPro/` folder directly into the **Sites** dropzone (or connect your GitHub repository with build command left blank and publish directory set to `.`).
3. Netlify will publish your live HTTPS URL within seconds.
