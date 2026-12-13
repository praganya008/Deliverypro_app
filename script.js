/**
 * ============================================================================
 * DeliveryPro — Food Delivery & Logistics Management Platform
 * Vanilla JavaScript Application Logic & LocalStorage Persistence
 * ============================================================================
 */

const STORAGE_KEY = 'deliverypro_platform_state_v1';
const THEME_KEY = 'deliverypro_theme_v1';

// Chart instances registry so we can destroy/re-render cleanly
const charts = {
  revenueTrend: null,
  orderStatus: null,
  deliveryPerf: null,
  reportRestaurants: null,
  reportPayments: null,
};

// ============================================================================
// 1. INITIAL REALISTIC INDIAN SAMPLE DATASET
// ============================================================================
function createInitialState() {
  return {
    currentUser: {
      id: 'USR-01',
      name: 'Aarav Mehta',
      email: 'admin@deliverypro.in',
      role: 'Admin',
      entityId: null,
    },
    users: [
      { id: 'USR-01', name: 'Aarav Mehta', email: 'admin@deliverypro.in', password: 'demo123', role: 'Admin', entityId: null },
      { id: 'USR-02', name: 'Spice Garden Kitchen', email: 'kitchen@spicegarden.in', password: 'demo123', role: 'Restaurant', entityId: 'REST-01' },
      { id: 'USR-03', name: 'Rajesh Kumar', email: 'rajesh@deliverypro.in', password: 'demo123', role: 'Delivery Partner', entityId: 'DP-01' },
      { id: 'USR-04', name: 'Ananya Sharma', email: 'ananya@example.in', password: 'demo123', role: 'Customer', entityId: 'CUST-01' },
    ],
    restaurants: [
      { id: 'REST-01', name: 'Spice Garden Kitchen', cuisine: 'North Indian & Tandoor', location: 'Indiranagar, Bengaluru', contact: '+91 80412 34510', rating: 4.7, isOpen: true },
      { id: 'REST-02', name: 'Dakshin Bhavan', cuisine: 'South Indian Tiffin', location: 'Koramangala, Bengaluru', contact: '+91 80412 88921', rating: 4.8, isOpen: true },
      { id: 'REST-03', name: 'Bombay Tiffin Co.', cuisine: 'Maharashtrian & Street Food', location: 'Bandra West, Mumbai', contact: '+91 22491 77604', rating: 4.5, isOpen: true },
      { id: 'REST-04', name: 'Royal Tandoor House', cuisine: 'Mughlai & Kebabs', location: 'Connaught Place, Delhi', contact: '+91 11432 61209', rating: 4.6, isOpen: true },
      { id: 'REST-05', name: 'Malabar Coast Express', cuisine: 'Kerala Seafood & Biryani', location: 'Banjara Hills, Hyderabad', contact: '+91 40481 55318', rating: 4.4, isOpen: false },
      { id: 'REST-06', name: 'Punjabi Haveli', cuisine: 'Dhaba & Curries', location: 'Koregaon Park, Pune', contact: '+91 20462 99012', rating: 4.5, isOpen: true },
    ],
    partners: [
      { id: 'DP-01', name: 'Rajesh Kumar', phone: '9876543210', vehicle: 'EV Scooter', rating: 4.9, status: 'On Delivery', city: 'Bengaluru' },
      { id: 'DP-02', name: 'Vikram Singh', phone: '9820145678', vehicle: 'Motorcycle', rating: 4.7, status: 'Available', city: 'Mumbai' },
      { id: 'DP-03', name: 'Arjun Nair', phone: '9845012398', vehicle: 'EV Scooter', rating: 4.8, status: 'On Delivery', city: 'Bengaluru' },
      { id: 'DP-04', name: 'Karthik Reddy', phone: '9989044123', vehicle: 'Scooter', rating: 4.6, status: 'Available', city: 'Hyderabad' },
      { id: 'DP-05', name: 'Sneha Patil', phone: '9765088234', vehicle: 'EV Scooter', rating: 4.9, status: 'Break', city: 'Pune' },
      { id: 'DP-06', name: 'Mohammed Irfan', phone: '9811233445', vehicle: 'Motorcycle', rating: 4.5, status: 'Available', city: 'Delhi' },
    ],
    customers: [
      { id: 'CUST-01', name: 'Ananya Sharma', email: 'ananya@example.in', phone: '9845112233', address: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru' },
      { id: 'CUST-02', name: 'Rohan Verma', email: 'rohan.verma@example.in', phone: '9820334455', address: 'Pali Hill Road, Bandra West, Mumbai' },
      { id: 'CUST-03', name: 'Priya Iyer', email: 'priya.iyer@example.in', phone: '9880556677', address: '4th Block, Koramangala, Bengaluru' },
      { id: 'CUST-04', name: 'Aditya Patel', email: 'aditya.patel@example.in', phone: '9811778899', address: 'Block C, Hauz Khas Enclave, New Delhi' },
      { id: 'CUST-05', name: 'Meera Krishnan', email: 'meera.k@example.in', phone: '9840990011', address: '2nd Cross, HSR Layout, Bengaluru' },
      { id: 'CUST-06', name: 'Siddharth Joshi', email: 'siddharth.j@example.in', phone: '9822110099', address: 'Lane 6, Koregaon Park, Pune' },
      { id: 'CUST-07', name: 'Kavya Nair', email: 'kavya.nair@example.in', phone: '9849223344', address: 'Road No. 12, Banjara Hills, Hyderabad' },
      { id: 'CUST-08', name: 'Rahul Deshmukh', email: 'rahul.d@example.in', phone: '9823445566', address: 'Lokhandwala Complex, Andheri West, Mumbai' },
      { id: 'CUST-09', name: 'Nisha Gupta', email: 'nisha.gupta@example.in', phone: '9810667788', address: 'Sector 18, Noida, Delhi NCR' },
      { id: 'CUST-10', name: 'Varun Malhotra', email: 'varun.m@example.in', phone: '9845889900', address: 'ITPL Main Road, Whitefield, Bengaluru' },
    ],
    orders: [
      { id: 'ORD-1041', customerId: 'CUST-01', restaurantId: 'REST-01', partnerId: 'DP-01', items: 'Paneer Tikka Masala, Garlic Naan (2)', amount: 640, date: '2026-12-12', paymentMethod: 'UPI', status: 'Out for Delivery', etaMins: 14, distanceKm: 4.2 },
      { id: 'ORD-1040', customerId: 'CUST-03', restaurantId: 'REST-02', partnerId: 'DP-03', items: 'Ghee Roast Dosa, Filter Coffee (2)', amount: 380, date: '2026-12-12', paymentMethod: 'UPI', status: 'Out for Delivery', etaMins: 11, distanceKm: 3.1 },
      { id: 'ORD-1039', customerId: 'CUST-02', restaurantId: 'REST-03', partnerId: 'DP-02', items: 'Vada Pav Platter, Pav Bhaji', amount: 460, date: '2026-12-12', paymentMethod: 'Credit Card', status: 'Preparing', etaMins: 26, distanceKm: 5.4 },
      { id: 'ORD-1038', customerId: 'CUST-04', restaurantId: 'REST-04', partnerId: 'DP-06', items: 'Tandoori Chicken, Butter Roti (4)', amount: 890, date: '2026-12-12', paymentMethod: 'Net Banking', status: 'Pending', etaMins: 34, distanceKm: 6.8 },
      { id: 'ORD-1037', customerId: 'CUST-05', restaurantId: 'REST-01', partnerId: 'DP-01', items: 'Dal Makhani Combo, Gulab Jamun', amount: 520, date: '2026-12-11', paymentMethod: 'Mobile Wallet', status: 'Delivered', etaMins: 0, distanceKm: 4.8 },
      { id: 'ORD-1036', customerId: 'CUST-06', restaurantId: 'REST-06', partnerId: 'DP-05', items: 'Amritsari Kulcha Thali, Lassi', amount: 590, date: '2026-12-11', paymentMethod: 'UPI', status: 'Delivered', etaMins: 0, distanceKm: 3.6 },
      { id: 'ORD-1035', customerId: 'CUST-07', restaurantId: 'REST-05', partnerId: 'DP-04', items: 'Malabar Fish Curry, Appam (3)', amount: 740, date: '2026-12-10', paymentMethod: 'Cash on Delivery', status: 'Delivered', etaMins: 0, distanceKm: 5.1 },
      { id: 'ORD-1034', customerId: 'CUST-08', restaurantId: 'REST-03', partnerId: 'DP-02', items: 'Misal Pav, Kothimbir Vadi', amount: 340, date: '2026-12-10', paymentMethod: 'UPI', status: 'Delivered', etaMins: 0, distanceKm: 4.5 },
      { id: 'ORD-1033', customerId: 'CUST-09', restaurantId: 'REST-04', partnerId: 'DP-06', items: 'Mutton Seekh Kebab, Biryani', amount: 1120, date: '2026-12-09', paymentMethod: 'Credit Card', status: 'Delivered', etaMins: 0, distanceKm: 7.2 },
      { id: 'ORD-1032', customerId: 'CUST-10', restaurantId: 'REST-02', partnerId: 'DP-03', items: 'Idli Vada Combo, Pongal', amount: 310, date: '2026-12-08', paymentMethod: 'Mobile Wallet', status: 'Cancelled', etaMins: 0, distanceKm: 6.4 },
      { id: 'ORD-1031', customerId: 'CUST-01', restaurantId: 'REST-02', partnerId: 'DP-01', items: 'Masala Dosa, Kesari Bath', amount: 290, date: '2026-12-07', paymentMethod: 'UPI', status: 'Delivered', etaMins: 0, distanceKm: 3.9 },
      { id: 'ORD-1030', customerId: 'CUST-04', restaurantId: 'REST-04', partnerId: 'DP-06', items: 'Shahi Paneer, Jeera Rice', amount: 680, date: '2026-12-06', paymentMethod: 'Cash on Delivery', status: 'Delivered', etaMins: 0, distanceKm: 5.9 },
    ],
    payments: [
      { id: 'PAY-9012', orderId: 'ORD-1041', customerId: 'CUST-01', amount: 640, method: 'UPI', reference: 'ananya@okicici', date: '2026-12-12', status: 'Paid' },
      { id: 'PAY-9011', orderId: 'ORD-1040', customerId: 'CUST-03', amount: 380, method: 'UPI', reference: 'priya.iyer@ybl', date: '2026-12-12', status: 'Paid' },
      { id: 'PAY-9010', orderId: 'ORD-1039', customerId: 'CUST-02', amount: 460, method: 'Credit Card', reference: 'HDFC **** 4821', date: '2026-12-12', status: 'Paid' },
      { id: 'PAY-9009', orderId: 'ORD-1038', customerId: 'CUST-04', amount: 890, method: 'Net Banking', reference: 'ICICI NetBank #7741', date: '2026-12-12', status: 'Pending' },
      { id: 'PAY-9008', orderId: 'ORD-1037', customerId: 'CUST-05', amount: 520, method: 'Mobile Wallet', reference: 'Paytm Wallet #3092', date: '2026-12-11', status: 'Paid' },
      { id: 'PAY-9007', orderId: 'ORD-1036', customerId: 'CUST-06', amount: 590, method: 'UPI', reference: 'siddharth@okaxis', date: '2026-12-11', status: 'Paid' },
      { id: 'PAY-9006', orderId: 'ORD-1035', customerId: 'CUST-07', amount: 740, method: 'Cash on Delivery', reference: 'COD Collected', date: '2026-12-10', status: 'Paid' },
      { id: 'PAY-9005', orderId: 'ORD-1034', customerId: 'CUST-08', amount: 340, method: 'UPI', reference: 'rahul.d@oksbi', date: '2026-12-10', status: 'Paid' },
      { id: 'PAY-9004', orderId: 'ORD-1033', customerId: 'CUST-09', amount: 1120, method: 'Credit Card', reference: 'SBI **** 9104', date: '2026-12-09', status: 'Paid' },
      { id: 'PAY-9003', orderId: 'ORD-1032', customerId: 'CUST-10', amount: 310, method: 'Mobile Wallet', reference: 'PhonePe Wallet #881', date: '2026-12-08', status: 'Refunded' },
      { id: 'PAY-9002', orderId: 'ORD-1031', customerId: 'CUST-01', amount: 290, method: 'UPI', reference: 'ananya@okicici', date: '2026-12-07', status: 'Paid' },
      { id: 'PAY-9001', orderId: 'ORD-1030', customerId: 'CUST-04', amount: 680, method: 'Cash on Delivery', reference: 'COD Pending Remit', date: '2026-12-06', status: 'Pending' },
    ],
    reviews: [
      { id: 'REV-01', customerId: 'CUST-05', targetType: 'Restaurant', targetId: 'REST-01', rating: 5, comment: 'Rich Dal Makhani and super fresh naans packed neatly without any leakage.', date: '2026-12-11' },
      { id: 'REV-02', customerId: 'CUST-01', targetType: 'Delivery Partner', targetId: 'DP-01', rating: 5, comment: 'Rajesh arrived 6 minutes ahead of ETA and followed contactless drop instructions.', date: '2026-12-11' },
      { id: 'REV-03', customerId: 'CUST-06', targetType: 'Restaurant', targetId: 'REST-06', rating: 4, comment: 'Authentic Amritsari kulchas and creamy lassi. Packaging was sturdy.', date: '2026-12-11' },
      { id: 'REV-04', customerId: 'CUST-08', targetType: 'Delivery Partner', targetId: 'DP-02', rating: 5, comment: 'Vikram navigated Mumbai evening traffic smoothly and kept the food hot.', date: '2026-12-10' },
      { id: 'REV-05', customerId: 'CUST-07', targetType: 'Restaurant', targetId: 'REST-05', rating: 4, comment: 'Flavorful Malabar curry and soft appams, slight delay during dinner rush.', date: '2026-12-10' },
      { id: 'REV-06', customerId: 'CUST-09', targetType: 'Restaurant', targetId: 'REST-04', rating: 5, comment: 'Best Mutton Seekh Kebab in Central Delhi. Generous portion size.', date: '2026-12-09' },
      { id: 'REV-07', customerId: 'CUST-03', targetType: 'Delivery Partner', targetId: 'DP-03', rating: 5, comment: 'Arjun was polite and double-checked the order items before leaving.', date: '2026-12-08' },
    ],
    notifications: [
      { id: 'NOTIF-01', title: 'ORD-1041 is Out for Delivery', message: 'Rajesh Kumar picked up the order from Spice Garden Kitchen.', time: 'Just now', read: false },
      { id: 'NOTIF-02', title: 'New Order ORD-1038 Placed', message: 'Aditya Patel placed a ₹890 order at Royal Tandoor House.', time: '14 mins ago', read: false },
      { id: 'NOTIF-03', title: 'Refund Processed for ORD-1032', message: '₹310 refunded via Mobile Wallet for cancelled order.', time: '2 hours ago', read: true },
    ],
  };
}

// ============================================================================
// 2. STATE & PERSISTENCE HELPERS
// ============================================================================
let state = loadState();
let activeSection = 'dashboard';
let orderStatusFilter = 'All';
let restFilter = 'All';
let partnerFilter = 'All';
let reviewFilter = 'All';
let globalSearchQuery = '';
let selectedTrackingOrderId = state.orders[0]?.id || '';
let activeRoutePlan = null;
let confirmCallback = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createInitialState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.orders)) {
      throw new Error('Invalid state');
    }
    return parsed;
  } catch {
    const seed = createInitialState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatINR(amount) {
  const num = Number(amount) || 0;
  return '₹' + num.toLocaleString('en-IN');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCustomerById(id) {
  return state.customers.find((c) => c.id === id);
}

function getRestaurantById(id) {
  return state.restaurants.find((r) => r.id === id);
}

function getPartnerById(id) {
  return state.partners.find((p) => p.id === id);
}

function nextId(prefix, list) {
  const nums = list.map((item) => {
    const match = String(item.id).match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  });
  const max = nums.length ? Math.max(...nums) : 0;
  return `${prefix}-${String(max + 1).padStart(2, '0')}`;
}

function nextOrderId() {
  const nums = state.orders.map((o) => parseInt(o.id.replace(/\D/g, ''), 10) || 1000);
  return `ORD-${(nums.length ? Math.max(...nums) : 1040) + 1}`;
}

function nextPaymentId() {
  const nums = state.payments.map((p) => parseInt(p.id.replace(/\D/g, ''), 10) || 9000);
  return `PAY-${(nums.length ? Math.max(...nums) : 9010) + 1}`;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

// ============================================================================
// 3. NOTIFICATIONS & TOASTS
// ============================================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon =
    type === 'success' ? 'fa-circle-check' :
    type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-info';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(6px)';
    setTimeout(() => toast.remove(), 180);
  }, 3200);
}

function addNotification(title, message) {
  state.notifications.unshift({
    id: `NOTIF-${Date.now()}`,
    title,
    message,
    time: 'Just now',
    read: false,
  });
  if (state.notifications.length > 25) {
    state.notifications.pop();
  }
  saveState();
  renderNotifications();
}

function renderNotifications() {
  const listEl = document.getElementById('notif-list');
  const badge = document.getElementById('notif-unread-count');
  const unreadCount = state.notifications.filter((n) => !n.read).length;

  if (unreadCount > 0) {
    badge.textContent = String(unreadCount);
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  if (!state.notifications.length) {
    listEl.innerHTML = `<div class="empty-state"><i class="fa-solid fa-bell-slash"></i><p>No notifications yet.</p></div>`;
    return;
  }

  listEl.innerHTML = state.notifications
    .map(
      (n) => `
      <div class="notif-item ${n.read ? '' : 'unread'}">
        <div class="notif-title">${escapeHtml(n.title)}</div>
        <div style="font-size:0.82rem; color:var(--text-secondary); margin-top:2px;">${escapeHtml(n.message)}</div>
        <div class="notif-time">${escapeHtml(n.time)}</div>
      </div>`
    )
    .join('');
}

// ============================================================================
// 4. ROLE-BASED ACCESS & NAVIGATION
// ============================================================================
function getRoleScopedOrders() {
  const user = state.currentUser;
  if (!user || user.role === 'Admin') return state.orders;
  if (user.role === 'Restaurant' && user.entityId) {
    return state.orders.filter((o) => o.restaurantId === user.entityId);
  }
  if (user.role === 'Delivery Partner' && user.entityId) {
    return state.orders.filter((o) => o.partnerId === user.entityId);
  }
  if (user.role === 'Customer' && user.entityId) {
    return state.orders.filter((o) => o.customerId === user.entityId);
  }
  return state.orders;
}

function getRoleScopedPayments() {
  const user = state.currentUser;
  if (!user || user.role === 'Admin') return state.payments;
  if (user.role === 'Customer' && user.entityId) {
    return state.payments.filter((p) => p.customerId === user.entityId);
  }
  const orderIds = new Set(getRoleScopedOrders().map((o) => o.id));
  return state.payments.filter((p) => orderIds.has(p.orderId));
}

function applyRoleNavigation() {
  const role = state.currentUser?.role || 'Admin';
  const navItems = document.querySelectorAll('.nav-item[data-nav]');
  let firstAllowed = 'dashboard';

  navItems.forEach((btn) => {
    const allowed = (btn.dataset.roles || '').split(',').map((s) => s.trim());
    const visible = allowed.includes(role);
    btn.classList.toggle('hidden', !visible);
    if (visible && firstAllowed === 'dashboard' && btn.dataset.nav === 'dashboard') {
      firstAllowed = 'dashboard';
    }
  });

  // Update session card
  const name = state.currentUser?.name || 'Aarav Mehta';
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  document.getElementById('session-avatar').textContent = initials;
  document.getElementById('session-name').textContent = name;
  document.getElementById('session-role').textContent = role;

  // Check if current section is allowed for new role
  const currentBtn = document.querySelector(`.nav-item[data-nav="${activeSection}"]`);
  if (!currentBtn || currentBtn.classList.contains('hidden')) {
    navigateTo(firstAllowed);
  }
}

const SECTION_LABELS = {
  dashboard: 'Dashboard',
  orders: 'Order Management',
  restaurants: 'Restaurants',
  partners: 'Delivery Partners',
  tracking: 'Live Order Tracking',
  routes: 'Route Optimization',
  payments: 'Payments',
  customers: 'Customers',
  reviews: 'Reviews & Ratings',
  reports: 'Reports & Analytics',
};

function navigateTo(sectionKey) {
  activeSection = sectionKey;
  document.querySelectorAll('.module-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `section-${sectionKey}`);
  });
  document.querySelectorAll('.nav-item[data-nav]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === sectionKey);
  });
  document.getElementById('topbar-page-title').textContent = SECTION_LABELS[sectionKey] || 'Dashboard';

  // Close mobile sidebar if open
  document.getElementById('sidebar').classList.remove('open');

  // Re-render specific charts/sections cleanly
  if (sectionKey === 'dashboard') renderDashboard();
  if (sectionKey === 'tracking') renderTracking();
  if (sectionKey === 'routes') renderRouteModule();
  if (sectionKey === 'reports') renderReports();
}

function updateSidebarCounts() {
  document.getElementById('nav-count-orders').textContent = String(getRoleScopedOrders().length);
  document.getElementById('nav-count-restaurants').textContent = String(state.restaurants.length);
  document.getElementById('nav-count-partners').textContent = String(state.partners.length);
  document.getElementById('nav-count-customers').textContent = String(state.customers.length);
}

// ============================================================================
// 5. STATUS HELPERS
// ============================================================================
function statusIcon(status) {
  switch (status) {
    case 'Pending': return '<i class="fa-regular fa-clock"></i>';
    case 'Preparing': return '<i class="fa-solid fa-fire-burner"></i>';
    case 'Out for Delivery': return '<i class="fa-solid fa-motorcycle"></i>';
    case 'Delivered':
    case 'Paid':
    case 'Available':
    case 'Open': return '<i class="fa-solid fa-circle-check"></i>';
    case 'Cancelled':
    case 'Failed':
    case 'Offline':
    case 'Closed': return '<i class="fa-solid fa-circle-xmark"></i>';
    case 'Refunded': return '<i class="fa-solid fa-rotate-left"></i>';
    case 'Break': return '<i class="fa-solid fa-mug-hot"></i>';
    case 'On Delivery': return '<i class="fa-solid fa-route"></i>';
    default: return '<i class="fa-solid fa-circle-info"></i>';
  }
}

function statusClass(status) {
  switch (status) {
    case 'Pending': return 'status-pending';
    case 'Preparing': return 'status-preparing';
    case 'Out for Delivery':
    case 'On Delivery': return 'status-out';
    case 'Delivered':
    case 'Paid':
    case 'Available':
    case 'Open': return 'status-delivered';
    case 'Cancelled':
    case 'Failed':
    case 'Offline':
    case 'Closed': return 'status-cancelled';
    case 'Refunded':
    case 'Break': return 'status-refunded';
    default: return '';
  }
}

function renderStatusBadge(status) {
  return `<span class="status-text ${statusClass(status)}">${statusIcon(status)} ${escapeHtml(status)}</span>`;
}

function renderStars(rating) {
  const full = Math.round(Number(rating) || 0);
  let html = '<span class="star-display" aria-label="Rated ' + full + ' out of 5">';
  for (let i = 1; i <= 5; i++) {
    html += i <= full
      ? '<i class="fa-solid fa-star"></i>'
      : '<i class="fa-regular fa-star" style="color:var(--border-strong);"></i>';
  }
  html += ` <span class="tabular-nums" style="color:var(--text-primary); font-weight:600; margin-left:4px;">${Number(rating).toFixed(1)}</span></span>`;
  return html;
}

// ============================================================================
// 6. MODULE A: ADMIN DASHBOARD & CHARTS
// ============================================================================
function getChartThemeColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    text: isDark ? '#CBD5E1' : '#4B5563',
    grid: isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(31, 41, 55, 0.08)',
    surface: isDark ? '#1E293B' : '#FFFFFF',
  };
}

function renderDashboard() {
  const orders = getRoleScopedOrders();
  const nonCancelled = orders.filter((o) => o.status !== 'Cancelled');
  const totalRevenue = nonCancelled.reduce((sum, o) => sum + Number(o.amount || 0), 0);
  const deliveredCount = orders.filter((o) => o.status === 'Delivered').length;
  const activeOrders = orders.filter((o) => ['Pending', 'Preparing', 'Out for Delivery'].includes(o.status));
  const outForDelivery = orders.filter((o) => o.status === 'Out for Delivery').length;
  const availPartners = state.partners.filter((p) => p.status === 'Available').length;
  const avgOrder = nonCancelled.length ? Math.round(totalRevenue / nonCancelled.length) : 0;

  const role = state.currentUser?.role || 'Admin';
  document.getElementById('dashboard-heading').textContent =
    role === 'Admin' ? 'Operations Overview' : `${role} Workspace`;
  document.getElementById('dashboard-subheading').textContent =
    role === 'Admin'
      ? 'Real-time summary of orders, revenue, restaurant activity, and rider dispatch.'
      : `Viewing activity scoped to ${state.currentUser.name} (${role}).`;

  document.getElementById('kpi-total-orders').textContent = String(orders.length);
  document.getElementById('kpi-orders-meta').textContent = `${deliveredCount} delivered`;
  document.getElementById('kpi-total-revenue').textContent = formatINR(totalRevenue);
  document.getElementById('kpi-revenue-meta').textContent = `Avg order ${formatINR(avgOrder)}`;
  document.getElementById('kpi-active-deliveries').textContent = String(activeOrders.length);
  document.getElementById('kpi-active-meta').textContent = `${outForDelivery} out for delivery`;
  document.getElementById('kpi-total-customers').textContent = String(state.customers.length);
  document.getElementById('kpi-available-partners').textContent = String(availPartners);
  document.getElementById('kpi-partners-meta').textContent = `${state.partners.length} total fleet`;

  // Recent Orders Table (top 6)
  const recentTbody = document.getElementById('recent-orders-tbody');
  const recent = [...orders].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 6);
  recentTbody.innerHTML = recent.length
    ? recent
        .map((o) => {
          const cust = getCustomerById(o.customerId);
          const rest = getRestaurantById(o.restaurantId);
          return `
            <tr>
              <td class="mono">${escapeHtml(o.id)}</td>
              <td>${escapeHtml(cust ? cust.name : 'Guest')}</td>
              <td>${escapeHtml(rest ? rest.name : 'Unknown')}</td>
              <td class="text-right tabular-nums">${formatINR(o.amount)}</td>
              <td>${renderStatusBadge(o.status)}</td>
              <td class="text-right">
                <button type="button" class="row-btn" data-track-order="${escapeHtml(o.id)}" title="Track Order">
                  <i class="fa-solid fa-location-crosshairs"></i>
                </button>
              </td>
            </tr>`;
        })
        .join('')
    : `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:24px;">No orders available yet.</td></tr>`;

  renderDashboardCharts(orders);
}

function renderDashboardCharts(orders) {
  if (typeof Chart === 'undefined') return;
  const theme = getChartThemeColors();

  // 1. Revenue & Order Volume by Date
  const dateMap = {};
  orders.forEach((o) => {
    if (!dateMap[o.date]) dateMap[o.date] = { revenue: 0, count: 0 };
    if (o.status !== 'Cancelled') dateMap[o.date].revenue += Number(o.amount || 0);
    dateMap[o.date].count += 1;
  });
  const sortedDates = Object.keys(dateMap).sort();
  const revLabels = sortedDates.map((d) => d.slice(5));
  const revValues = sortedDates.map((d) => dateMap[d].revenue);
  const countValues = sortedDates.map((d) => dateMap[d].count);

  if (charts.revenueTrend) charts.revenueTrend.destroy();
  const revCtx = document.getElementById('chart-revenue-trend');
  if (revCtx) {
    charts.revenueTrend = new Chart(revCtx, {
      type: 'bar',
      data: {
        labels: revLabels,
        datasets: [
          {
            label: 'Revenue (₹)',
            data: revValues,
            backgroundColor: '#F97316',
            borderRadius: 6,
            yAxisID: 'y',
          },
          {
            label: 'Orders',
            data: countValues,
            type: 'line',
            borderColor: '#16A34A',
            backgroundColor: '#16A34A',
            tension: 0.3,
            yAxisID: 'y1',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: theme.text } } },
        scales: {
          x: { ticks: { color: theme.text }, grid: { display: false } },
          y: { ticks: { color: theme.text }, grid: { color: theme.grid } },
          y1: { position: 'right', ticks: { color: theme.text, stepSize: 1 }, grid: { display: false } },
        },
      },
    });
  }

  // 2. Order Status Doughnut
  const statuses = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
  const statusCounts = statuses.map((s) => orders.filter((o) => o.status === s).length);
  if (charts.orderStatus) charts.orderStatus.destroy();
  const statusCtx = document.getElementById('chart-order-status');
  if (statusCtx) {
    charts.orderStatus = new Chart(statusCtx, {
      type: 'doughnut',
      data: {
        labels: statuses,
        datasets: [
          {
            data: statusCounts,
            backgroundColor: ['#D97706', '#2563EB', '#F97316', '#16A34A', '#DC2626'],
            borderColor: theme.surface,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: theme.text, boxWidth: 12 } } },
      },
    });
  }

  // 3. Delivery Performance Bar Chart
  const partnerNames = state.partners.map((p) => p.name.split(' ')[0]);
  const partnerDelivered = state.partners.map(
    (p) => state.orders.filter((o) => o.partnerId === p.id && o.status === 'Delivered').length
  );
  const partnerActive = state.partners.map(
    (p) => state.orders.filter((o) => o.partnerId === p.id && ['Pending', 'Preparing', 'Out for Delivery'].includes(o.status)).length
  );

  if (charts.deliveryPerf) charts.deliveryPerf.destroy();
  const perfCtx = document.getElementById('chart-delivery-perf');
  if (perfCtx) {
    charts.deliveryPerf = new Chart(perfCtx, {
      type: 'bar',
      data: {
        labels: partnerNames,
        datasets: [
          { label: 'Delivered', data: partnerDelivered, backgroundColor: '#16A34A', borderRadius: 4 },
          { label: 'Active', data: partnerActive, backgroundColor: '#F97316', borderRadius: 4 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: theme.text } } },
        scales: {
          x: { stacked: true, ticks: { color: theme.text }, grid: { display: false } },
          y: { stacked: true, ticks: { color: theme.text, stepSize: 1 }, grid: { color: theme.grid } },
        },
      },
    });
  }
}

// ============================================================================
// 7. MODULE B: ORDER MANAGEMENT (FULL CRUD + STATUS SYNC)
// ============================================================================
function renderOrders() {
  const tbody = document.getElementById('orders-tbody');
  const emptyEl = document.getElementById('orders-empty');
  const search = (document.getElementById('order-search-input').value || globalSearchQuery).trim().toLowerCase();
  const sortMode = document.getElementById('order-sort-select').value;

  let list = [...getRoleScopedOrders()];
  if (orderStatusFilter !== 'All') {
    list = list.filter((o) => o.status === orderStatusFilter);
  }
  if (search) {
    list = list.filter((o) => {
      const cust = getCustomerById(o.customerId)?.name.toLowerCase() || '';
      const rest = getRestaurantById(o.restaurantId)?.name.toLowerCase() || '';
      const partner = getPartnerById(o.partnerId)?.name.toLowerCase() || '';
      return (
        o.id.toLowerCase().includes(search) ||
        cust.includes(search) ||
        rest.includes(search) ||
        partner.includes(search) ||
        o.paymentMethod.toLowerCase().includes(search)
      );
    });
  }

  list.sort((a, b) => {
    if (sortMode === 'date-desc') return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
    if (sortMode === 'date-asc') return a.date.localeCompare(b.date) || a.id.localeCompare(b.id);
    if (sortMode === 'amount-desc') return b.amount - a.amount;
    if (sortMode === 'amount-asc') return a.amount - b.amount;
    return 0;
  });

  if (!list.length) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  const statuses = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
  tbody.innerHTML = list
    .map((o) => {
      const cust = getCustomerById(o.customerId);
      const rest = getRestaurantById(o.restaurantId);
      const partner = getPartnerById(o.partnerId);
      return `
        <tr>
          <td class="mono" style="font-weight:600;">${escapeHtml(o.id)}</td>
          <td>
            <div style="font-weight:500;">${escapeHtml(cust ? cust.name : 'Unknown')}</div>
            <div style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(o.items || 'Standard Meal')}</div>
          </td>
          <td>${escapeHtml(rest ? rest.name : 'Unknown')}</td>
          <td class="text-right tabular-nums" style="font-weight:600;">${formatINR(o.amount)}</td>
          <td class="mono" style="font-size:0.82rem;">${escapeHtml(o.date)}</td>
          <td>${escapeHtml(o.paymentMethod)}</td>
          <td>${escapeHtml(partner ? partner.name : 'Unassigned')}</td>
          <td>
            <select class="inline-status-select ${statusClass(o.status)}" data-order-status="${escapeHtml(o.id)}" aria-label="Status for ${escapeHtml(o.id)}">
              ${statuses.map((s) => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td class="text-right">
            <div class="table-actions">
              <button type="button" class="row-btn" data-track-order="${escapeHtml(o.id)}" title="Live Track">
                <i class="fa-solid fa-location-crosshairs"></i>
              </button>
              <button type="button" class="row-btn" data-edit-order="${escapeHtml(o.id)}" title="Edit Order">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button type="button" class="row-btn danger" data-delete-order="${escapeHtml(o.id)}" title="Delete Order">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </td>
        </tr>`;
    })
    .join('');
}

function updateOrderStatus(orderId, newStatus) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order || order.status === newStatus) return;
  const oldStatus = order.status;
  order.status = newStatus;

  // Update dynamic ETA based on status
  if (newStatus === 'Pending') order.etaMins = 32;
  else if (newStatus === 'Preparing') order.etaMins = 24;
  else if (newStatus === 'Out for Delivery') order.etaMins = 12;
  else order.etaMins = 0;

  // Sync Delivery Partner availability
  if (order.partnerId) {
    const partner = getPartnerById(order.partnerId);
    if (partner) {
      if (newStatus === 'Out for Delivery') {
        partner.status = 'On Delivery';
      } else if (newStatus === 'Delivered' || newStatus === 'Cancelled') {
        const stillOut = state.orders.some(
          (other) => other.id !== order.id && other.partnerId === partner.id && other.status === 'Out for Delivery'
        );
        if (!stillOut && partner.status === 'On Delivery') {
          partner.status = 'Available';
        }
      }
    }
  }

  // Sync linked payment on delivery/cancellation
  const payment = state.payments.find((p) => p.orderId === order.id);
  if (payment) {
    if (newStatus === 'Delivered' && order.paymentMethod === 'Cash on Delivery') {
      payment.status = 'Paid';
      payment.reference = 'COD Collected';
    } else if (newStatus === 'Cancelled' && payment.status === 'Paid') {
      payment.status = 'Refunded';
    }
  }

  saveState();
  addNotification(`${order.id} updated to ${newStatus}`, `Changed from ${oldStatus} to ${newStatus}.`);
  showToast(`Order ${order.id} marked as ${newStatus}`, 'success');
  refreshAllViews();
}

function openOrderModal(orderId = null) {
  const existing = orderId ? state.orders.find((o) => o.id === orderId) : null;
  const isEdit = Boolean(existing);

  const custOpts = state.customers
    .map((c) => `<option value="${c.id}" ${existing?.customerId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
    .join('');
  const restOpts = state.restaurants
    .map((r) => `<option value="${r.id}" ${existing?.restaurantId === r.id ? 'selected' : ''}>${escapeHtml(r.name)} (${escapeHtml(r.location)})</option>`)
    .join('');
  const partnerOpts =
    `<option value="">Unassigned</option>` +
    state.partners
      .map((p) => `<option value="${p.id}" ${existing?.partnerId === p.id ? 'selected' : ''}>${escapeHtml(p.name)} (${escapeHtml(p.status)})</option>`)
      .join('');

  const methods = ['UPI', 'Credit Card', 'Cash on Delivery', 'Net Banking', 'Mobile Wallet'];
  const statuses = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  openFormModal(
    isEdit ? `Edit Order ${existing.id}` : 'Create New Order',
    `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="m-ord-customer">Customer</label>
          <select id="m-ord-customer" class="select-field">${custOpts}</select>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-ord-restaurant">Restaurant</label>
          <select id="m-ord-restaurant" class="select-field">${restOpts}</select>
        </div>
        <div class="form-group full">
          <label class="form-label" for="m-ord-items">Items Summary</label>
          <input id="m-ord-items" class="input-field" type="text" value="${escapeHtml(existing?.items || '')}" placeholder="e.g. Masala Dosa, Filter Coffee (2)" required />
          <span class="form-error" id="err-m-ord-items"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-ord-amount">Amount (₹)</label>
          <input id="m-ord-amount" class="input-field" type="number" min="50" step="10" value="${existing ? existing.amount : 450}" required />
          <span class="form-error" id="err-m-ord-amount"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-ord-date">Order Date</label>
          <input id="m-ord-date" class="input-field" type="date" value="${existing ? existing.date : todayISO()}" required />
          <span class="form-error" id="err-m-ord-date"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-ord-payment">Payment Method</label>
          <select id="m-ord-payment" class="select-field">
            ${methods.map((m) => `<option value="${m}" ${existing?.paymentMethod === m ? 'selected' : ''}>${m}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-ord-partner">Delivery Partner</label>
          <select id="m-ord-partner" class="select-field">${partnerOpts}</select>
        </div>
        <div class="form-group full">
          <label class="form-label" for="m-ord-status">Order Status</label>
          <select id="m-ord-status" class="select-field">
            ${statuses.map((s) => `<option value="${s}" ${(existing?.status || 'Pending') === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    `,
    () => {
      const items = document.getElementById('m-ord-items').value.trim();
      const amount = Number(document.getElementById('m-ord-amount').value);
      const date = document.getElementById('m-ord-date').value;
      let valid = true;

      if (!items || items.length < 3) {
        setFieldError('m-ord-items', 'Please enter ordered items.');
        valid = false;
      }
      if (!Number.isFinite(amount) || amount < 20) {
        setFieldError('m-ord-amount', 'Amount must be at least ₹20.');
        valid = false;
      }
      if (!date) {
        setFieldError('m-ord-date', 'Select a valid date.');
        valid = false;
      }
      if (!valid) return false;

      const customerId = document.getElementById('m-ord-customer').value;
      const restaurantId = document.getElementById('m-ord-restaurant').value;
      const partnerId = document.getElementById('m-ord-partner').value;
      const paymentMethod = document.getElementById('m-ord-payment').value;
      const status = document.getElementById('m-ord-status').value;

      if (isEdit) {
        existing.customerId = customerId;
        existing.restaurantId = restaurantId;
        existing.partnerId = partnerId;
        existing.items = items;
        existing.amount = amount;
        existing.date = date;
        existing.paymentMethod = paymentMethod;
        updateOrderStatus(existing.id, status);
        showToast(`Order ${existing.id} updated`, 'success');
      } else {
        const newId = nextOrderId();
        const newOrder = {
          id: newId,
          customerId,
          restaurantId,
          partnerId,
          items,
          amount,
          date,
          paymentMethod,
          status,
          etaMins: status === 'Delivered' || status === 'Cancelled' ? 0 : 28,
          distanceKm: Number((2.5 + Math.random() * 5).toFixed(1)),
        };
        state.orders.unshift(newOrder);
        // Create linked payment record
        const cust = getCustomerById(customerId);
        state.payments.unshift({
          id: nextPaymentId(),
          orderId: newId,
          customerId,
          amount,
          method: paymentMethod,
          reference:
            paymentMethod === 'UPI'
              ? `${(cust?.name.split(' ')[0] || 'user').toLowerCase()}@okicici`
              : paymentMethod === 'Cash on Delivery'
              ? 'COD Expected'
              : `${paymentMethod} Ref`,
          date,
          status: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid',
        });
        selectedTrackingOrderId = newId;
        addNotification(`New Order ${newId}`, `${cust?.name || 'Customer'} placed an order worth ${formatINR(amount)}.`);
        showToast(`Order ${newId} created`, 'success');
      }
      saveState();
      refreshAllViews();
      return true;
    }
  );
}

// ============================================================================
// 8. MODULE C: RESTAURANT MANAGEMENT
// ============================================================================
function renderRestaurants() {
  const grid = document.getElementById('restaurants-grid');
  const emptyEl = document.getElementById('restaurants-empty');
  const search = (document.getElementById('restaurant-search-input').value || globalSearchQuery).trim().toLowerCase();

  let list = [...state.restaurants];
  if (restFilter === 'Open') list = list.filter((r) => r.isOpen);
  if (restFilter === 'Closed') list = list.filter((r) => !r.isOpen);
  if (search) {
    list = list.filter(
      (r) =>
        r.name.toLowerCase().includes(search) ||
        r.cuisine.toLowerCase().includes(search) ||
        r.location.toLowerCase().includes(search)
    );
  }

  if (!list.length) {
    grid.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  grid.innerHTML = list
    .map((r) => {
      const orderCount = state.orders.filter((o) => o.restaurantId === r.id).length;
      return `
        <article class="entity-card">
          <div class="entity-header">
            <div>
              <h3 class="entity-title">${escapeHtml(r.name)}</h3>
              <div class="entity-meta">
                <span>${escapeHtml(r.cuisine)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(r.id)}</span>
              </div>
            </div>
            ${renderStatusBadge(r.isOpen ? 'Open' : 'Closed')}
          </div>

          <div class="entity-details">
            <div class="entity-detail-row">
              <span>Location</span>
              <span style="font-weight:500;">${escapeHtml(r.location)}</span>
            </div>
            <div class="entity-detail-row">
              <span>Contact</span>
              <span class="mono" style="font-size:0.82rem;">${escapeHtml(r.contact)}</span>
            </div>
            <div class="entity-detail-row">
              <span>Rating &amp; Volume</span>
              <span>${renderStars(r.rating)} · <span class="tabular-nums">${orderCount} orders</span></span>
            </div>
          </div>

          <div class="entity-footer">
            <label class="switch-wrap">
              <input type="checkbox" class="switch-input" data-toggle-rest="${escapeHtml(r.id)}" ${r.isOpen ? 'checked' : ''} />
              <span>${r.isOpen ? 'Accepting Orders' : 'Closed'}</span>
            </label>
            <div class="table-actions">
              <button type="button" class="row-btn" data-edit-rest="${escapeHtml(r.id)}" title="Edit Restaurant">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button type="button" class="row-btn danger" data-delete-rest="${escapeHtml(r.id)}" title="Delete Restaurant">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </article>`;
    })
    .join('');
}

function openRestaurantModal(restId = null) {
  const existing = restId ? state.restaurants.find((r) => r.id === restId) : null;
  const isEdit = Boolean(existing);

  openFormModal(
    isEdit ? `Edit ${existing.name}` : 'Add New Restaurant',
    `
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label" for="m-rest-name">Restaurant Name</label>
          <input id="m-rest-name" class="input-field" type="text" value="${escapeHtml(existing?.name || '')}" placeholder="e.g. Karavalli Coastal Kitchen" required />
          <span class="form-error" id="err-m-rest-name"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-rest-cuisine">Cuisine Type</label>
          <input id="m-rest-cuisine" class="input-field" type="text" value="${escapeHtml(existing?.cuisine || '')}" placeholder="e.g. Coastal & Seafood" required />
          <span class="form-error" id="err-m-rest-cuisine"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-rest-location">Location / City</label>
          <input id="m-rest-location" class="input-field" type="text" value="${escapeHtml(existing?.location || '')}" placeholder="e.g. Jayanagar, Bengaluru" required />
          <span class="form-error" id="err-m-rest-location"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-rest-contact">Contact Number</label>
          <input id="m-rest-contact" class="input-field" type="text" value="${escapeHtml(existing?.contact || '')}" placeholder="+91 80412 11223" required />
          <span class="form-error" id="err-m-rest-contact"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-rest-rating">Rating (1 - 5)</label>
          <input id="m-rest-rating" class="input-field" type="number" min="1" max="5" step="0.1" value="${existing ? existing.rating : 4.5}" required />
          <span class="form-error" id="err-m-rest-rating"></span>
        </div>
      </div>
    `,
    () => {
      const name = document.getElementById('m-rest-name').value.trim();
      const cuisine = document.getElementById('m-rest-cuisine').value.trim();
      const location = document.getElementById('m-rest-location').value.trim();
      const contact = document.getElementById('m-rest-contact').value.trim();
      const rating = Number(document.getElementById('m-rest-rating').value);
      let valid = true;

      if (name.length < 2) { setFieldError('m-rest-name', 'Enter a restaurant name.'); valid = false; }
      if (cuisine.length < 2) { setFieldError('m-rest-cuisine', 'Enter cuisine type.'); valid = false; }
      if (location.length < 3) { setFieldError('m-rest-location', 'Enter city and locality.'); valid = false; }
      if (contact.length < 8) { setFieldError('m-rest-contact', 'Enter valid contact number.'); valid = false; }
      if (!Number.isFinite(rating) || rating < 1 || rating > 5) { setFieldError('m-rest-rating', 'Rating must be 1.0 - 5.0.'); valid = false; }
      if (!valid) return false;

      if (isEdit) {
        Object.assign(existing, { name, cuisine, location, contact, rating });
        showToast(`${name} updated`, 'success');
      } else {
        const id = nextId('REST', state.restaurants);
        state.restaurants.push({ id, name, cuisine, location, contact, rating, isOpen: true });
        addNotification('New Restaurant Onboarded', `${name} (${location}) joined DeliveryPro.`);
        showToast(`${name} added`, 'success');
      }
      saveState();
      refreshAllViews();
      return true;
    }
  );
}

// ============================================================================
// 9. MODULE D: DELIVERY PARTNER MANAGEMENT
// ============================================================================
function renderPartners() {
  const grid = document.getElementById('partners-grid');
  const emptyEl = document.getElementById('partners-empty');
  const search = (document.getElementById('partner-search-input').value || globalSearchQuery).trim().toLowerCase();

  let list = [...state.partners];
  if (partnerFilter !== 'All') list = list.filter((p) => p.status === partnerFilter);
  if (search) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.phone.includes(search) ||
        p.vehicle.toLowerCase().includes(search) ||
        (p.city || '').toLowerCase().includes(search)
    );
  }

  if (!list.length) {
    grid.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  const statuses = ['Available', 'On Delivery', 'Break', 'Offline'];
  grid.innerHTML = list
    .map((p) => {
      const activeAssigned = state.orders.filter(
        (o) => o.partnerId === p.id && ['Pending', 'Preparing', 'Out for Delivery'].includes(o.status)
      ).length;
      const deliveredCount = state.orders.filter((o) => o.partnerId === p.id && o.status === 'Delivered').length;
      return `
        <article class="entity-card">
          <div class="entity-header">
            <div>
              <h3 class="entity-title">${escapeHtml(p.name)}</h3>
              <div class="entity-meta">
                <span>${escapeHtml(p.vehicle)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(p.city || 'India')}</span>
              </div>
            </div>
            ${renderStatusBadge(p.status)}
          </div>

          <div class="entity-details">
            <div class="entity-detail-row">
              <span>Phone</span>
              <span class="mono">+91 ${escapeHtml(p.phone)}</span>
            </div>
            <div class="entity-detail-row">
              <span>Rating</span>
              <span>${renderStars(p.rating)}</span>
            </div>
            <div class="entity-detail-row">
              <span>Workload</span>
              <span class="tabular-nums">${activeAssigned} active · ${deliveredCount} delivered</span>
            </div>
          </div>

          <div class="entity-footer">
            <select class="inline-status-select" data-partner-status="${escapeHtml(p.id)}" aria-label="Availability for ${escapeHtml(p.name)}">
              ${statuses.map((s) => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
            <div class="table-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-assign-partner="${escapeHtml(p.id)}">
                Assign
              </button>
              <button type="button" class="row-btn" data-edit-partner="${escapeHtml(p.id)}" title="Edit Partner">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button type="button" class="row-btn danger" data-delete-partner="${escapeHtml(p.id)}" title="Delete Partner">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </article>`;
    })
    .join('');
}

function openPartnerModal(partnerId = null) {
  const existing = partnerId ? state.partners.find((p) => p.id === partnerId) : null;
  const isEdit = Boolean(existing);
  const vehicles = ['EV Scooter', 'Motorcycle', 'Scooter', 'Bicycle'];
  const statuses = ['Available', 'On Delivery', 'Break', 'Offline'];

  openFormModal(
    isEdit ? `Edit ${existing.name}` : 'Add Delivery Partner',
    `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="m-dp-name">Full Name</label>
          <input id="m-dp-name" class="input-field" type="text" value="${escapeHtml(existing?.name || '')}" placeholder="e.g. Suresh Raina" required />
          <span class="form-error" id="err-m-dp-name"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-dp-phone">10-Digit Phone</label>
          <input id="m-dp-phone" class="input-field" type="tel" value="${escapeHtml(existing?.phone || '')}" placeholder="9876543210" required />
          <span class="form-error" id="err-m-dp-phone"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-dp-vehicle">Vehicle Type</label>
          <select id="m-dp-vehicle" class="select-field">
            ${vehicles.map((v) => `<option value="${v}" ${existing?.vehicle === v ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-dp-city">Operating City</label>
          <input id="m-dp-city" class="input-field" type="text" value="${escapeHtml(existing?.city || 'Bengaluru')}" required />
          <span class="form-error" id="err-m-dp-city"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-dp-rating">Rating (1 - 5)</label>
          <input id="m-dp-rating" class="input-field" type="number" min="1" max="5" step="0.1" value="${existing ? existing.rating : 4.8}" required />
          <span class="form-error" id="err-m-dp-rating"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-dp-status">Availability Status</label>
          <select id="m-dp-status" class="select-field">
            ${statuses.map((s) => `<option value="${s}" ${(existing?.status || 'Available') === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    `,
    () => {
      const name = document.getElementById('m-dp-name').value.trim();
      const phone = document.getElementById('m-dp-phone').value.replace(/\D/g, '');
      const vehicle = document.getElementById('m-dp-vehicle').value;
      const city = document.getElementById('m-dp-city').value.trim();
      const rating = Number(document.getElementById('m-dp-rating').value);
      const status = document.getElementById('m-dp-status').value;
      let valid = true;

      if (name.length < 2) { setFieldError('m-dp-name', 'Enter partner full name.'); valid = false; }
      if (phone.length !== 10) { setFieldError('m-dp-phone', 'Enter a valid 10-digit mobile number.'); valid = false; }
      if (city.length < 2) { setFieldError('m-dp-city', 'Enter operating city.'); valid = false; }
      if (!Number.isFinite(rating) || rating < 1 || rating > 5) { setFieldError('m-dp-rating', 'Rating must be 1.0 - 5.0.'); valid = false; }
      if (!valid) return false;

      if (isEdit) {
        Object.assign(existing, { name, phone, vehicle, city, rating, status });
        showToast(`${name} updated`, 'success');
      } else {
        const id = nextId('DP', state.partners);
        state.partners.push({ id, name, phone, vehicle, city, rating, status });
        addNotification('Partner Added', `${name} (${vehicle}) added to fleet.`);
        showToast(`${name} added to delivery fleet`, 'success');
      }
      saveState();
      refreshAllViews();
      return true;
    }
  );
}

function openAssignPartnerModal(partnerId) {
  const partner = getPartnerById(partnerId);
  if (!partner) return;
  const eligible = state.orders.filter((o) => ['Pending', 'Preparing', 'Out for Delivery'].includes(o.status));
  if (!eligible.length) {
    showToast('No active orders available to assign.', 'info');
    return;
  }

  openFormModal(
    `Assign Order to ${partner.name}`,
    `
      <div class="form-grid" style="grid-template-columns:1fr;">
        <div class="form-group">
          <label class="form-label" for="m-assign-order">Select Active Order</label>
          <select id="m-assign-order" class="select-field">
            ${eligible
              .map((o) => {
                const rest = getRestaurantById(o.restaurantId);
                return `<option value="${o.id}">${escapeHtml(o.id)} — ${escapeHtml(rest?.name || '')} (${escapeHtml(o.status)})</option>`;
              })
              .join('')}
          </select>
        </div>
      </div>
    `,
    () => {
      const orderId = document.getElementById('m-assign-order').value;
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return false;
      order.partnerId = partner.id;
      if (order.status === 'Out for Delivery') partner.status = 'On Delivery';
      saveState();
      addNotification('Partner Assigned', `${partner.name} assigned to ${order.id}.`);
      showToast(`${partner.name} assigned to ${order.id}`, 'success');
      refreshAllViews();
      return true;
    }
  );
}

// ============================================================================
// 10. MODULE E: LIVE ORDER TRACKING (SIMULATED)
// ============================================================================
function renderTracking() {
  const selectEl = document.getElementById('tracking-order-select');
  const orders = getRoleScopedOrders();

  if (!orders.length) {
    document.getElementById('track-order-title').textContent = 'No Orders Available';
    return;
  }

  if (!orders.some((o) => o.id === selectedTrackingOrderId)) {
    selectedTrackingOrderId = orders[0].id;
  }

  selectEl.innerHTML = orders
    .map((o) => {
      const cust = getCustomerById(o.customerId);
      return `<option value="${o.id}" ${o.id === selectedTrackingOrderId ? 'selected' : ''}>${escapeHtml(o.id)} — ${escapeHtml(cust?.name || '')} (${escapeHtml(o.status)})</option>`;
    })
    .join('');

  const order = orders.find((o) => o.id === selectedTrackingOrderId) || orders[0];
  const cust = getCustomerById(order.customerId);
  const rest = getRestaurantById(order.restaurantId);
  const partner = getPartnerById(order.partnerId);

  document.getElementById('track-order-title').textContent = `${order.id} · ${order.items}`;
  document.getElementById('track-order-meta').textContent = `${cust?.name || 'Customer'} · ${formatINR(order.amount)} (${order.paymentMethod})`;
  document.getElementById('track-status-label').outerHTML = `<span id="track-status-label" class="status-text ${statusClass(order.status)}">${statusIcon(order.status)} ${escapeHtml(order.status)}</span>`;

  document.getElementById('track-eta-value').textContent =
    order.status === 'Delivered' ? 'Delivered' :
    order.status === 'Cancelled' ? 'Cancelled' : `${order.etaMins || 18} mins`;
  document.getElementById('track-partner-name').textContent = partner ? partner.name : 'Pending Dispatch';
  document.getElementById('track-partner-meta').textContent = partner ? `${partner.vehicle} · +91 ${partner.phone}` : 'Awaiting rider assignment';
  document.getElementById('track-distance-value').textContent = `${order.distanceKm || 4.2} km`;
  document.getElementById('track-pickup-addr').textContent = rest ? `${rest.name}, ${rest.location}` : 'Restaurant Hub';
  document.getElementById('track-drop-addr').textContent = cust ? cust.address : 'Customer Address';

  const simLocText = {
    Pending: `Simulated Position: Waiting for restaurant confirmation at ${rest?.location || 'Kitchen'}`,
    Preparing: `Simulated Position: Chef preparing items at ${rest?.name || 'Kitchen'}`,
    'Out for Delivery': `Simulated Position: Rider en route near mid-city arterial (${(Number(order.distanceKm || 4) * 0.35).toFixed(1)} km remaining)`,
    Delivered: `Simulated Position: Delivered to ${cust?.address || 'Customer doorstep'}`,
    Cancelled: 'Simulated Position: Order cancelled before completion',
  };
  document.getElementById('track-sim-location').textContent = simLocText[order.status] || '';

  // Timeline Steps
  const steps = [
    { key: 'Pending', title: 'Order Placed', desc: 'Order received and verified with payment gateway.' },
    { key: 'Preparing', title: 'Preparing in Kitchen', desc: `${rest?.name || 'Restaurant'} is freshly packing your meal.` },
    { key: 'Out for Delivery', title: 'Out for Delivery', desc: `${partner?.name || 'Delivery Partner'} is en route to drop-off.` },
    { key: 'Delivered', title: 'Delivered', desc: 'Handed over safely at customer address.' },
  ];

  const orderIndex = steps.findIndex((s) => s.key === order.status);
  const timelineEl = document.getElementById('tracking-timeline');

  if (order.status === 'Cancelled') {
    timelineEl.innerHTML = `
      <div class="timeline-step cancelled">
        <div class="timeline-marker"><i class="fa-solid fa-xmark"></i></div>
        <div>
          <div class="timeline-title">Order Cancelled</div>
          <div class="timeline-desc">This order was cancelled. Any prepaid amount is marked for refund.</div>
        </div>
      </div>`;
  } else {
    timelineEl.innerHTML = steps
      .map((step, idx) => {
        const cls = idx < orderIndex ? 'done' : idx === orderIndex ? (order.status === 'Delivered' ? 'done' : 'active') : '';
        const icon = cls === 'done' ? '<i class="fa-solid fa-check"></i>' : `<span>${idx + 1}</span>`;
        return `
          <div class="timeline-step ${cls}">
            <div class="timeline-marker">${icon}</div>
            <div>
              <div class="timeline-title">${step.title}</div>
              <div class="timeline-desc">${step.desc}</div>
            </div>
          </div>`;
      })
      .join('');
  }

  renderTrackingSvg(order.status);
}

function renderTrackingSvg(status) {
  const svg = document.getElementById('tracking-map-svg');
  // Rider coordinate along path based on order status
  const progressMap = {
    Pending: { x: 80, y: 175, pct: 0 },
    Preparing: { x: 185, y: 120, pct: 0.25 },
    'Out for Delivery': { x: 375, y: 105, pct: 0.68 },
    Delivered: { x: 520, y: 80, pct: 1 },
    Cancelled: { x: 80, y: 175, pct: 0 },
  };
  const pos = progressMap[status] || progressMap.Pending;

  svg.innerHTML = `
    <defs>
      <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="600" height="260" fill="url(#mapGrid)" />

    <!-- Simulated city roads -->
    <path d="M 40 210 Q 220 205 310 140 T 560 70" fill="none" stroke="rgba(148,163,184,0.28)" stroke-width="14" stroke-linecap="round"/>
    <path d="M 80 175 C 160 175, 200 105, 310 110 C 410 115, 450 80, 520 80" fill="none" stroke="#F97316" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>

    <!-- Restaurant Hub -->
    <circle cx="80" cy="175" r="14" fill="#1F2937" stroke="#FFFFFF" stroke-width="3"/>
    <text x="80" y="208" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Restaurant</text>

    <!-- Waypoint -->
    <circle cx="310" cy="110" r="6" fill="#F97316" opacity="0.7"/>
    <text x="310" y="135" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.7">Transit Hub</text>

    <!-- Customer Destination -->
    <circle cx="520" cy="80" r="14" fill="#16A34A" stroke="#FFFFFF" stroke-width="3"/>
    <text x="520" y="114" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Customer</text>

    <!-- Simulated Rider Pin -->
    <g transform="translate(${pos.x}, ${pos.y})">
      <circle r="17" fill="#F97316" opacity="0.22"/>
      <circle r="10" fill="#F97316" stroke="#FFFFFF" stroke-width="2.5"/>
      <text y="-16" text-anchor="middle" fill="#F97316" font-size="11" font-weight="700">${status === 'Cancelled' ? 'Cancelled' : 'Rider'}</text>
    </g>
  `;
}

function advanceSelectedTrackingOrder() {
  const order = state.orders.find((o) => o.id === selectedTrackingOrderId);
  if (!order) return;
  const flow = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];
  const idx = flow.indexOf(order.status);
  if (idx === -1 || idx === flow.length - 1) {
    showToast(`Order ${order.id} is already ${order.status}.`, 'info');
    return;
  }
  updateOrderStatus(order.id, flow[idx + 1]);
}

// ============================================================================
// 11. MODULE F: ROUTE OPTIMIZATION
// ============================================================================
function renderRouteModule() {
  const presetEl = document.getElementById('route-order-preset');
  const activeOrders = state.orders.filter((o) => o.status !== 'Cancelled');
  presetEl.innerHTML =
    `<option value="">Custom Route Selection</option>` +
    activeOrders
      .map((o) => {
        const rest = getRestaurantById(o.restaurantId);
        return `<option value="${o.id}">${escapeHtml(o.id)} — ${escapeHtml(rest?.location || '')}</option>`;
      })
      .join('');

  calculateSimulatedRoute();
}

function calculateSimulatedRoute() {
  const pickup = document.getElementById('route-pickup').value;
  const drop = document.getElementById('route-drop').value;
  const vehicle = document.getElementById('route-vehicle').value;
  const traffic = document.getElementById('route-traffic').value;

  // Deterministic simulated distance hash based on pickup + drop names
  let seed = 0;
  for (const ch of pickup + drop) seed += ch.charCodeAt(0);
  const baseDist = Number((3.4 + (seed % 58) / 10).toFixed(1));
  const optDist = Number((baseDist * 0.81).toFixed(1));

  const speedMap = { 'EV Scooter': 28, Motorcycle: 31, Scooter: 25, Bicycle: 14 };
  const trafficMult = traffic === 'Light' ? 1.0 : traffic === 'Moderate' ? 1.28 : 1.62;
  const speed = speedMap[vehicle] || 26;

  const stdEta = Math.max(8, Math.round((baseDist / speed) * 60 * trafficMult + 4));
  const optEta = Math.max(6, Math.round((optDist / (speed * 1.12)) * 60 * (trafficMult * 0.88) + 2));
  const savedMins = Math.max(2, stdEta - optEta);

  activeRoutePlan = { pickup, drop, baseDist, optDist, stdEta, optEta, savedMins, vehicle, traffic };

  document.getElementById('route-std-dist').textContent = `${baseDist} km`;
  document.getElementById('route-std-eta').textContent = `Est. Duration: ${stdEta} mins`;
  document.getElementById('route-opt-dist').textContent = `${optDist} km`;
  document.getElementById('route-opt-eta').textContent = `Est. Duration: ${optEta} mins · Saves ${savedMins} mins`;
  document.getElementById('route-visual-subtitle').textContent = `${pickup} → ${drop} (${vehicle})`;

  const svg = document.getElementById('route-svg');
  svg.innerHTML = `
    <defs>
      <pattern id="routeGrid" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="600" height="260" fill="url(#routeGrid)" />

    <!-- Standard longer route -->
    <path d="M 75 185 L 220 210 L 410 190 L 525 75" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-dasharray="6 5"/>
    <text x="310" y="218" text-anchor="middle" fill="#64748B" font-size="11">Standard Route (${baseDist} km · ${stdEta}m)</text>

    <!-- Optimized arterial bypass -->
    <path d="M 75 185 Q 250 90 525 75" fill="none" stroke="#F97316" stroke-width="4.5" stroke-linecap="round"/>
    <text x="275" y="92" text-anchor="middle" fill="#F97316" font-size="11.5" font-weight="700">Optimized Route (${optDist} km · ${optEta}m)</text>

    <circle cx="75" cy="185" r="12" fill="#1F2937" stroke="#FFFFFF" stroke-width="3"/>
    <text x="75" y="216" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Pickup</text>

    <circle cx="525" cy="75" r="12" fill="#16A34A" stroke="#FFFFFF" stroke-width="3"/>
    <text x="525" y="106" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Drop-off</text>
  `;

  document.getElementById('route-steps-list').innerHTML = `
    <div><strong>1. Pickup:</strong> Depart ${escapeHtml(pickup)} via inner arterial corridor</div>
    <div><strong>2. Bypass:</strong> Avoid ${escapeHtml(traffic.toLowerCase())} congestion junction (saves ${(baseDist - optDist).toFixed(1)} km)</div>
    <div><strong>3. Arrival:</strong> Reach ${escapeHtml(drop)} in ~${optEta} mins (${savedMins} mins faster)</div>
  `;
}

// ============================================================================
// 12. MODULE G: PAYMENT MANAGEMENT
// ============================================================================
function renderPayments() {
  const payments = getRoleScopedPayments();
  const methodFilter = document.getElementById('payment-method-filter').value;
  const statusFilter = document.getElementById('payment-status-filter').value;
  const search = (document.getElementById('payment-search-input').value || globalSearchQuery).trim().toLowerCase();

  // KPIs across scoped payments
  const settled = payments.filter((p) => p.status === 'Paid');
  const pending = payments.filter((p) => p.status === 'Pending');
  const refunded = payments.filter((p) => p.status === 'Refunded');
  const rate = payments.length ? Math.round((settled.length / payments.length) * 100) : 0;

  document.getElementById('pay-kpi-settled').textContent = formatINR(settled.reduce((s, p) => s + p.amount, 0));
  document.getElementById('pay-kpi-settled-count').textContent = `${settled.length} transactions`;
  document.getElementById('pay-kpi-pending').textContent = formatINR(pending.reduce((s, p) => s + p.amount, 0));
  document.getElementById('pay-kpi-pending-count').textContent = `${pending.length} awaiting settlement`;
  document.getElementById('pay-kpi-refunded').textContent = formatINR(refunded.reduce((s, p) => s + p.amount, 0));
  document.getElementById('pay-kpi-refunded-count').textContent = `${refunded.length} refunds processed`;
  document.getElementById('pay-kpi-rate').textContent = `${rate}%`;

  let list = [...payments];
  if (methodFilter !== 'All') list = list.filter((p) => p.method === methodFilter);
  if (statusFilter !== 'All') list = list.filter((p) => p.status === statusFilter);
  if (search) {
    list = list.filter((p) => {
      const cust = getCustomerById(p.customerId)?.name.toLowerCase() || '';
      return (
        p.id.toLowerCase().includes(search) ||
        p.orderId.toLowerCase().includes(search) ||
        p.reference.toLowerCase().includes(search) ||
        cust.includes(search)
      );
    });
  }

  const tbody = document.getElementById('payments-tbody');
  const emptyEl = document.getElementById('payments-empty');
  if (!list.length) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  const payStatuses = ['Paid', 'Pending', 'Failed', 'Refunded'];
  tbody.innerHTML = list
    .map((p) => {
      const cust = getCustomerById(p.customerId);
      return `
        <tr>
          <td class="mono" style="font-weight:600;">${escapeHtml(p.id)}</td>
          <td class="mono">${escapeHtml(p.orderId)}</td>
          <td>${escapeHtml(cust ? cust.name : 'Customer')}</td>
          <td>${escapeHtml(p.method)}</td>
          <td class="mono" style="font-size:0.8rem; color:var(--text-secondary);">${escapeHtml(p.reference)}</td>
          <td class="text-right tabular-nums" style="font-weight:600;">${formatINR(p.amount)}</td>
          <td class="mono" style="font-size:0.82rem;">${escapeHtml(p.date)}</td>
          <td>
            <select class="inline-status-select ${statusClass(p.status)}" data-payment-status="${escapeHtml(p.id)}" aria-label="Payment status for ${escapeHtml(p.id)}">
              ${payStatuses.map((s) => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td class="text-right">
            <button type="button" class="btn btn-secondary btn-sm" data-refund-payment="${escapeHtml(p.id)}" ${p.status === 'Refunded' ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
              Refund
            </button>
          </td>
        </tr>`;
    })
    .join('');
}

// ============================================================================
// 13. MODULE H: CUSTOMER MANAGEMENT
// ============================================================================
function renderCustomers() {
  const tbody = document.getElementById('customers-tbody');
  const emptyEl = document.getElementById('customers-empty');
  const search = (document.getElementById('customer-search-input').value || globalSearchQuery).trim().toLowerCase();
  const sortMode = document.getElementById('customer-sort-select').value;

  let list = state.customers.map((c) => {
    const custOrders = state.orders.filter((o) => o.customerId === c.id);
    const totalSpent = custOrders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.amount, 0);
    return { ...c, orderCount: custOrders.length, totalSpent };
  });

  if (search) {
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(search) ||
        c.email.toLowerCase().includes(search) ||
        c.phone.includes(search) ||
        c.address.toLowerCase().includes(search)
    );
  }

  list.sort((a, b) => {
    if (sortMode === 'name-asc') return a.name.localeCompare(b.name);
    if (sortMode === 'orders-desc') return b.orderCount - a.orderCount;
    if (sortMode === 'spend-desc') return b.totalSpent - a.totalSpent;
    return 0;
  });

  if (!list.length) {
    tbody.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  tbody.innerHTML = list
    .map(
      (c) => `
      <tr>
        <td>
          <div style="font-weight:600;">${escapeHtml(c.name)}</div>
          <div class="mono" style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(c.id)}</div>
        </td>
        <td>${escapeHtml(c.email)}</td>
        <td class="mono">+91 ${escapeHtml(c.phone)}</td>
        <td style="max-width:260px;">${escapeHtml(c.address)}</td>
        <td class="text-right tabular-nums">${c.orderCount}</td>
        <td class="text-right tabular-nums" style="font-weight:600;">${formatINR(c.totalSpent)}</td>
        <td class="text-right">
          <div class="table-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-cust-history="${escapeHtml(c.id)}">
              History
            </button>
            <button type="button" class="row-btn" data-edit-cust="${escapeHtml(c.id)}" title="Edit Customer">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button type="button" class="row-btn danger" data-delete-cust="${escapeHtml(c.id)}" title="Delete Customer">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>`
    )
    .join('');
}

function openCustomerModal(custId = null) {
  const existing = custId ? state.customers.find((c) => c.id === custId) : null;
  const isEdit = Boolean(existing);

  openFormModal(
    isEdit ? `Edit ${existing.name}` : 'Add New Customer',
    `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="m-cust-name">Full Name</label>
          <input id="m-cust-name" class="input-field" type="text" value="${escapeHtml(existing?.name || '')}" placeholder="e.g. Riya Kapoor" required />
          <span class="form-error" id="err-m-cust-name"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-cust-phone">10-Digit Phone</label>
          <input id="m-cust-phone" class="input-field" type="tel" value="${escapeHtml(existing?.phone || '')}" placeholder="9876543210" required />
          <span class="form-error" id="err-m-cust-phone"></span>
        </div>
        <div class="form-group full">
          <label class="form-label" for="m-cust-email">Email Address</label>
          <input id="m-cust-email" class="input-field" type="email" value="${escapeHtml(existing?.email || '')}" placeholder="riya@example.in" required />
          <span class="form-error" id="err-m-cust-email"></span>
        </div>
        <div class="form-group full">
          <label class="form-label" for="m-cust-addr">Delivery Address</label>
          <textarea id="m-cust-addr" class="textarea-field" placeholder="Flat/House No, Street, Locality, City">${escapeHtml(existing?.address || '')}</textarea>
          <span class="form-error" id="err-m-cust-addr"></span>
        </div>
      </div>
    `,
    () => {
      const name = document.getElementById('m-cust-name').value.trim();
      const phone = document.getElementById('m-cust-phone').value.replace(/\D/g, '');
      const email = document.getElementById('m-cust-email').value.trim();
      const address = document.getElementById('m-cust-addr').value.trim();
      let valid = true;

      if (name.length < 2) { setFieldError('m-cust-name', 'Enter customer full name.'); valid = false; }
      if (phone.length !== 10) { setFieldError('m-cust-phone', 'Enter valid 10-digit phone.'); valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError('m-cust-email', 'Enter valid email address.'); valid = false; }
      if (address.length < 6) { setFieldError('m-cust-addr', 'Enter complete delivery address.'); valid = false; }
      if (!valid) return false;

      if (isEdit) {
        Object.assign(existing, { name, phone, email, address });
        showToast(`${name} updated`, 'success');
      } else {
        const id = nextId('CUST', state.customers);
        state.customers.push({ id, name, phone, email, address });
        showToast(`${name} added`, 'success');
      }
      saveState();
      refreshAllViews();
      return true;
    }
  );
}

function openCustomerHistoryModal(custId) {
  const cust = getCustomerById(custId);
  if (!cust) return;
  const custOrders = state.orders.filter((o) => o.customerId === custId);

  document.getElementById('history-modal-title').textContent = `${cust.name} — Order History (${custOrders.length})`;
  document.getElementById('history-modal-body').innerHTML = custOrders.length
    ? `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Restaurant</th>
              <th>Items</th>
              <th class="text-right">Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${custOrders
              .map((o) => {
                const rest = getRestaurantById(o.restaurantId);
                return `
                  <tr>
                    <td class="mono">${escapeHtml(o.id)}</td>
                    <td>${escapeHtml(rest?.name || 'Unknown')}</td>
                    <td>${escapeHtml(o.items)}</td>
                    <td class="text-right tabular-nums">${formatINR(o.amount)}</td>
                    <td class="mono">${escapeHtml(o.date)}</td>
                    <td>${renderStatusBadge(o.status)}</td>
                  </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>`
    : `<div class="empty-state"><i class="fa-solid fa-bag-shopping"></i><p>No orders placed by this customer yet.</p></div>`;

  document.getElementById('history-modal').classList.remove('hidden');
}

// ============================================================================
// 14. MODULE I: REVIEWS & RATINGS
// ============================================================================
function renderReviews() {
  const restAvg = state.restaurants.length
    ? (state.restaurants.reduce((s, r) => s + Number(r.rating), 0) / state.restaurants.length).toFixed(1)
    : '0.0';
  const dpAvg = state.partners.length
    ? (state.partners.reduce((s, p) => s + Number(p.rating), 0) / state.partners.length).toFixed(1)
    : '0.0';

  document.getElementById('rev-kpi-rest').textContent = `${restAvg} ★`;
  document.getElementById('rev-kpi-rest-count').textContent = `Across ${state.restaurants.length} restaurants`;
  document.getElementById('rev-kpi-partner').textContent = `${dpAvg} ★`;
  document.getElementById('rev-kpi-partner-count').textContent = `Across ${state.partners.length} partners`;
  document.getElementById('rev-kpi-total').textContent = String(state.reviews.length);

  const search = (document.getElementById('review-search-input').value || globalSearchQuery).trim().toLowerCase();
  let list = [...state.reviews];
  if (reviewFilter !== 'All') list = list.filter((r) => r.targetType === reviewFilter);
  if (search) {
    list = list.filter((r) => {
      const cust = getCustomerById(r.customerId)?.name.toLowerCase() || '';
      const target =
        (r.targetType === 'Restaurant'
          ? getRestaurantById(r.targetId)?.name
          : getPartnerById(r.targetId)?.name
        )?.toLowerCase() || '';
      return cust.includes(search) || target.includes(search) || r.comment.toLowerCase().includes(search);
    });
  }

  const grid = document.getElementById('reviews-grid');
  const emptyEl = document.getElementById('reviews-empty');
  if (!list.length) {
    grid.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  grid.innerHTML = list
    .map((r) => {
      const cust = getCustomerById(r.customerId);
      const target =
        r.targetType === 'Restaurant'
          ? getRestaurantById(r.targetId)?.name
          : getPartnerById(r.targetId)?.name;
      return `
        <article class="entity-card">
          <div class="entity-header">
            <div>
              <h3 class="entity-title">${escapeHtml(target || 'Unknown')}</h3>
              <div class="entity-meta">
                <span>${escapeHtml(r.targetType)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(r.date)}</span>
              </div>
            </div>
            ${renderStars(r.rating)}
          </div>
          <p style="font-size:0.9rem; color:var(--text-secondary);">“${escapeHtml(r.comment)}”</p>
          <div class="entity-footer">
            <span style="font-size:0.82rem; color:var(--text-muted);">By ${escapeHtml(cust?.name || 'Customer')}</span>
            <button type="button" class="row-btn danger" data-delete-review="${escapeHtml(r.id)}" title="Delete Review">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </article>`;
    })
    .join('');
}

function openReviewModal() {
  let chosenRating = 5;
  const custOpts = state.customers.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
  const restOpts = state.restaurants.map((r) => `<option value="${r.id}">${escapeHtml(r.name)}</option>`).join('');
  const dpOpts = state.partners.map((p) => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join('');

  openFormModal(
    'Add Customer Review',
    `
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="m-rev-customer">Customer</label>
          <select id="m-rev-customer" class="select-field">${custOpts}</select>
        </div>
        <div class="form-group">
          <label class="form-label" for="m-rev-type">Review For</label>
          <select id="m-rev-type" class="select-field">
            <option value="Restaurant">Restaurant</option>
            <option value="Delivery Partner">Delivery Partner</option>
          </select>
        </div>
        <div class="form-group full">
          <label class="form-label" for="m-rev-target">Select Restaurant / Partner</label>
          <select id="m-rev-target" class="select-field">${restOpts}</select>
        </div>
        <div class="form-group full">
          <span class="form-label">Star Rating</span>
          <div class="star-picker" id="m-rev-stars">
            ${[1, 2, 3, 4, 5]
              .map((n) => `<button type="button" class="star-pick-btn active" data-star="${n}" aria-label="${n} stars"><i class="fa-solid fa-star"></i></button>`)
              .join('')}
          </div>
        </div>
        <div class="form-group full">
          <label class="form-label" for="m-rev-comment">Review Comment</label>
          <textarea id="m-rev-comment" class="textarea-field" placeholder="Share feedback on food quality or delivery experience..."></textarea>
          <span class="form-error" id="err-m-rev-comment"></span>
        </div>
      </div>
    `,
    () => {
      const comment = document.getElementById('m-rev-comment').value.trim();
      if (comment.length < 5) {
        setFieldError('m-rev-comment', 'Please write at least 5 characters.');
        return false;
      }
      const customerId = document.getElementById('m-rev-customer').value;
      const targetType = document.getElementById('m-rev-type').value;
      const targetId = document.getElementById('m-rev-target').value;

      state.reviews.unshift({
        id: nextId('REV', state.reviews),
        customerId,
        targetType,
        targetId,
        rating: chosenRating,
        comment,
        date: todayISO(),
      });

      // Recalculate target average rating
      const matching = state.reviews.filter((r) => r.targetType === targetType && r.targetId === targetId);
      const avg = Number((matching.reduce((s, r) => s + r.rating, 0) / matching.length).toFixed(1));
      if (targetType === 'Restaurant') {
        const rest = getRestaurantById(targetId);
        if (rest) rest.rating = avg;
      } else {
        const dp = getPartnerById(targetId);
        if (dp) dp.rating = avg;
      }

      saveState();
      showToast('Review published & rating updated', 'success');
      refreshAllViews();
      return true;
    }
  );

  // Wire target dropdown switching and star picker
  const typeSelect = document.getElementById('m-rev-type');
  const targetSelect = document.getElementById('m-rev-target');
  typeSelect.addEventListener('change', () => {
    targetSelect.innerHTML = typeSelect.value === 'Restaurant' ? restOpts : dpOpts;
  });

  document.querySelectorAll('#m-rev-stars .star-pick-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      chosenRating = Number(btn.dataset.star);
      document.querySelectorAll('#m-rev-stars .star-pick-btn').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.star) <= chosenRating);
      });
    });
  });
}

// ============================================================================
// 15. MODULE J: REPORTS & ANALYTICS + CSV EXPORTS
// ============================================================================
function renderReports() {
  // Restaurant Performance Table
  const restRows = state.restaurants.map((r) => {
    const restOrders = state.orders.filter((o) => o.restaurantId === r.id && o.status !== 'Cancelled');
    const revenue = restOrders.reduce((s, o) => s + o.amount, 0);
    return { ...r, orderCount: restOrders.length, revenue };
  });

  document.getElementById('report-restaurants-tbody').innerHTML = restRows
    .map(
      (r) => `
      <tr>
        <td style="font-weight:600;">${escapeHtml(r.name)}</td>
        <td>${escapeHtml(r.location)}</td>
        <td class="text-right tabular-nums">${r.orderCount}</td>
        <td class="text-right tabular-nums" style="font-weight:600;">${formatINR(r.revenue)}</td>
        <td class="text-right tabular-nums">${Number(r.rating).toFixed(1)} ★</td>
      </tr>`
    )
    .join('');

  // Partner Performance Table
  const partnerRows = state.partners.map((p) => {
    const assigned = state.orders.filter((o) => o.partnerId === p.id).length;
    const delivered = state.orders.filter((o) => o.partnerId === p.id && o.status === 'Delivered').length;
    return { ...p, assigned, delivered };
  });

  document.getElementById('report-partners-tbody').innerHTML = partnerRows
    .map(
      (p) => `
      <tr>
        <td style="font-weight:600;">${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.vehicle)}</td>
        <td class="text-right tabular-nums">${p.assigned}</td>
        <td class="text-right tabular-nums" style="font-weight:600;">${p.delivered}</td>
        <td class="text-right tabular-nums">${Number(p.rating).toFixed(1)} ★</td>
      </tr>`
    )
    .join('');

  if (typeof Chart === 'undefined') return;
  const theme = getChartThemeColors();

  // Chart: Revenue by Restaurant
  if (charts.reportRestaurants) charts.reportRestaurants.destroy();
  const restCtx = document.getElementById('chart-report-restaurants');
  if (restCtx) {
    charts.reportRestaurants = new Chart(restCtx, {
      type: 'bar',
      data: {
        labels: restRows.map((r) => r.name.split(' ').slice(0, 2).join(' ')),
        datasets: [
          {
            label: 'Revenue (₹)',
            data: restRows.map((r) => r.revenue),
            backgroundColor: '#F97316',
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: theme.text }, grid: { display: false } },
          y: { ticks: { color: theme.text }, grid: { color: theme.grid } },
        },
      },
    });
  }

  // Chart: Payment Method Breakdown
  const methods = ['UPI', 'Credit Card', 'Cash on Delivery', 'Net Banking', 'Mobile Wallet'];
  const methodTotals = methods.map((m) =>
    state.payments.filter((p) => p.method === m && p.status !== 'Refunded').reduce((s, p) => s + p.amount, 0)
  );
  if (charts.reportPayments) charts.reportPayments.destroy();
  const payCtx = document.getElementById('chart-report-payments');
  if (payCtx) {
    charts.reportPayments = new Chart(payCtx, {
      type: 'pie',
      data: {
        labels: methods,
        datasets: [
          {
            data: methodTotals,
            backgroundColor: ['#F97316', '#2563EB', '#16A34A', '#D97706', '#7C3AED'],
            borderColor: theme.surface,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: theme.text, boxWidth: 12 } } },
      },
    });
  }
}

function downloadCSV(filename, headers, rows) {
  const csvCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(csvCell).join(','), ...rows.map((r) => r.map(csvCell).join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(`Exported ${filename}`, 'success');
}

function exportOrdersCSV() {
  const headers = ['Order ID', 'Customer', 'Restaurant', 'Items', 'Amount (INR)', 'Date', 'Payment Method', 'Partner', 'Status'];
  const rows = getRoleScopedOrders().map((o) => [
    o.id,
    getCustomerById(o.customerId)?.name || '',
    getRestaurantById(o.restaurantId)?.name || '',
    o.items,
    o.amount,
    o.date,
    o.paymentMethod,
    getPartnerById(o.partnerId)?.name || 'Unassigned',
    o.status,
  ]);
  downloadCSV('deliverypro_orders_report.csv', headers, rows);
}

function exportPaymentsCSV() {
  const headers = ['Payment ID', 'Order ID', 'Customer', 'Method', 'Reference', 'Amount (INR)', 'Date', 'Status'];
  const rows = getRoleScopedPayments().map((p) => [
    p.id,
    p.orderId,
    getCustomerById(p.customerId)?.name || '',
    p.method,
    p.reference,
    p.amount,
    p.date,
    p.status,
  ]);
  downloadCSV('deliverypro_revenue_payments.csv', headers, rows);
}

function exportRestaurantsCSV() {
  const headers = ['Restaurant ID', 'Name', 'Cuisine', 'Location', 'Orders', 'Revenue (INR)', 'Rating', 'Status'];
  const rows = state.restaurants.map((r) => {
    const restOrders = state.orders.filter((o) => o.restaurantId === r.id && o.status !== 'Cancelled');
    return [r.id, r.name, r.cuisine, r.location, restOrders.length, restOrders.reduce((s, o) => s + o.amount, 0), r.rating, r.isOpen ? 'Open' : 'Closed'];
  });
  downloadCSV('deliverypro_restaurant_performance.csv', headers, rows);
}

function exportPartnersCSV() {
  const headers = ['Partner ID', 'Name', 'Phone', 'Vehicle', 'City', 'Assigned Orders', 'Delivered Orders', 'Rating', 'Status'];
  const rows = state.partners.map((p) => [
    p.id,
    p.name,
    p.phone,
    p.vehicle,
    p.city,
    state.orders.filter((o) => o.partnerId === p.id).length,
    state.orders.filter((o) => o.partnerId === p.id && o.status === 'Delivered').length,
    p.rating,
    p.status,
  ]);
  downloadCSV('deliverypro_delivery_performance.csv', headers, rows);
}

// ============================================================================
// 16. MODALS & CONFIRMATION DIALOGS
// ============================================================================
let activeModalSubmitHandler = null;

function openFormModal(title, bodyHtml, onSubmit) {
  document.getElementById('form-modal-title').textContent = title;
  document.getElementById('form-modal-body').innerHTML = bodyHtml;
  activeModalSubmitHandler = onSubmit;
  document.getElementById('form-modal').classList.remove('hidden');
}

function closeFormModal() {
  document.getElementById('form-modal').classList.add('hidden');
  activeModalSubmitHandler = null;
}

function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(`err-${inputId}`);
  if (input) input.classList.add('input-invalid');
  if (err) err.textContent = message;
}

function clearFormErrors() {
  document.querySelectorAll('.input-invalid').forEach((el) => el.classList.remove('input-invalid'));
  document.querySelectorAll('.form-error').forEach((el) => (el.textContent = ''));
}

function openConfirmModal(title, message, onConfirm) {
  document.getElementById('confirm-modal-title').textContent = title;
  document.getElementById('confirm-modal-message').textContent = message;
  confirmCallback = onConfirm;
  document.getElementById('confirm-modal').classList.remove('hidden');
}

function closeConfirmModal() {
  document.getElementById('confirm-modal').classList.add('hidden');
  confirmCallback = null;
}

// ============================================================================
// 17. AUTHENTICATION & DEMO ACCOUNTS (MODULE K)
// ============================================================================
function showAuthScreen(show) {
  document.getElementById('auth-screen').classList.toggle('hidden', !show);
  document.getElementById('app-shell').classList.toggle('hidden', show);
}

function switchRoleSession(userObj) {
  state.currentUser = {
    id: userObj.id,
    name: userObj.name,
    email: userObj.email,
    role: userObj.role,
    entityId: userObj.entityId || null,
  };
  saveState();
  showAuthScreen(false);
  applyRoleNavigation();
  refreshAllViews();
  showToast(`Signed in as ${userObj.name} (${userObj.role})`, 'success');
}

// ============================================================================
// 18. DARK MODE THEME
// ============================================================================
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = document.getElementById('theme-toggle-icon');
  if (icon) {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

// ============================================================================
// 19. GLOBAL REFRESH & EVENT BINDING
// ============================================================================
function refreshAllViews() {
  updateSidebarCounts();
  renderDashboard();
  renderOrders();
  renderRestaurants();
  renderPartners();
  renderTracking();
  renderRouteModule();
  renderPayments();
  renderCustomers();
  renderReviews();
  renderReports();
  renderNotifications();
}

function bindEvents() {
  // Sidebar & Navigation
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(el.dataset.nav);
    });
  });

  document.querySelectorAll('[data-nav-jump]').forEach((el) => {
    el.addEventListener('click', () => navigateTo(el.dataset.navJump));
  });

  // Mobile Hamburger Drawer
  document.getElementById('hamburger-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
  document.getElementById('sidebar-close-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  // Theme Toggle
  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
    renderDashboard();
    renderReports();
  });

  // Global Search
  document.getElementById('global-search-input').addEventListener('input', (e) => {
    globalSearchQuery = e.target.value;
    renderOrders();
    renderRestaurants();
    renderPartners();
    renderPayments();
    renderCustomers();
    renderReviews();
  });

  // Notifications Drawer
  document.getElementById('notifications-btn').addEventListener('click', () => {
    document.getElementById('notifications-drawer').classList.remove('hidden');
  });
  document.getElementById('close-notif-btn').addEventListener('click', () => {
    document.getElementById('notifications-drawer').classList.add('hidden');
  });
  document.getElementById('notifications-drawer').addEventListener('click', (e) => {
    if (e.target.id === 'notifications-drawer') {
      document.getElementById('notifications-drawer').classList.add('hidden');
    }
  });
  document.getElementById('mark-all-read-btn').addEventListener('click', () => {
    state.notifications.forEach((n) => (n.read = true));
    saveState();
    renderNotifications();
  });
  document.getElementById('clear-notifs-btn').addEventListener('click', () => {
    state.notifications = [];
    saveState();
    renderNotifications();
  });

  // Topbar / Dashboard Primary Buttons
  document.getElementById('topbar-new-order-btn').addEventListener('click', () => openOrderModal());
  document.getElementById('dash-add-order-btn').addEventListener('click', () => openOrderModal());
  document.getElementById('orders-add-btn').addEventListener('click', () => openOrderModal());
  document.getElementById('dash-export-btn').addEventListener('click', exportOrdersCSV);
  document.getElementById('orders-export-csv-btn').addEventListener('click', exportOrdersCSV);
  document.getElementById('payments-export-csv-btn').addEventListener('click', exportPaymentsCSV);
  document.getElementById('rep-export-revenue-btn').addEventListener('click', exportPaymentsCSV);
  document.getElementById('rep-export-restaurants-btn').addEventListener('click', exportRestaurantsCSV);
  document.getElementById('rep-export-partners-btn').addEventListener('click', exportPartnersCSV);

  // Module Add Buttons
  document.getElementById('restaurants-add-btn').addEventListener('click', () => openRestaurantModal());
  document.getElementById('partners-add-btn').addEventListener('click', () => openPartnerModal());
  document.getElementById('customers-add-btn').addEventListener('click', () => openCustomerModal());
  document.getElementById('reviews-add-btn').addEventListener('click', () => openReviewModal());

  // Filter Tabs & Inputs
  document.querySelectorAll('[data-order-filter]').forEach((tab) => {
    tab.addEventListener('click', () => {
      orderStatusFilter = tab.dataset.orderFilter;
      document.querySelectorAll('[data-order-filter]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderOrders();
    });
  });
  document.getElementById('order-search-input').addEventListener('input', renderOrders);
  document.getElementById('order-sort-select').addEventListener('change', renderOrders);

  document.querySelectorAll('[data-rest-filter]').forEach((tab) => {
    tab.addEventListener('click', () => {
      restFilter = tab.dataset.restFilter;
      document.querySelectorAll('[data-rest-filter]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderRestaurants();
    });
  });
  document.getElementById('restaurant-search-input').addEventListener('input', renderRestaurants);

  document.querySelectorAll('[data-partner-filter]').forEach((tab) => {
    tab.addEventListener('click', () => {
      partnerFilter = tab.dataset.partnerFilter;
      document.querySelectorAll('[data-partner-filter]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderPartners();
    });
  });
  document.getElementById('partner-search-input').addEventListener('input', renderPartners);

  document.getElementById('payment-method-filter').addEventListener('change', renderPayments);
  document.getElementById('payment-status-filter').addEventListener('change', renderPayments);
  document.getElementById('payment-search-input').addEventListener('input', renderPayments);

  document.getElementById('customer-search-input').addEventListener('input', renderCustomers);
  document.getElementById('customer-sort-select').addEventListener('change', renderCustomers);

  document.querySelectorAll('[data-rev-filter]').forEach((tab) => {
    tab.addEventListener('click', () => {
      reviewFilter = tab.dataset.revFilter;
      document.querySelectorAll('[data-rev-filter]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderReviews();
    });
  });
  document.getElementById('review-search-input').addEventListener('input', renderReviews);

  // Live Tracking Controls
  document.getElementById('tracking-order-select').addEventListener('change', (e) => {
    selectedTrackingOrderId = e.target.value;
    renderTracking();
  });
  document.getElementById('tracking-advance-btn').addEventListener('click', advanceSelectedTrackingOrder);

  // Route Optimization Form
  document.getElementById('route-order-preset').addEventListener('change', (e) => {
    const order = state.orders.find((o) => o.id === e.target.value);
    if (!order) return;
    const rest = getRestaurantById(order.restaurantId);
    const pickupSelect = document.getElementById('route-pickup');
    if (rest && [...pickupSelect.options].some((opt) => opt.value === rest.location)) {
      pickupSelect.value = rest.location;
    }
    calculateSimulatedRoute();
  });
  document.getElementById('route-planner-form').addEventListener('submit', (e) => {
    e.preventDefault();
    calculateSimulatedRoute();
    showToast('Optimal route calculated', 'info');
  });
  document.getElementById('route-apply-btn').addEventListener('click', () => {
    const presetId = document.getElementById('route-order-preset').value;
    if (!activeRoutePlan) calculateSimulatedRoute();
    if (presetId) {
      const order = state.orders.find((o) => o.id === presetId);
      if (order) {
        order.distanceKm = activeRoutePlan.optDist;
        order.etaMins = activeRoutePlan.optEta;
        saveState();
        refreshAllViews();
        showToast(`Applied optimized route (${activeRoutePlan.optEta} mins) to ${order.id}`, 'success');
        return;
      }
    }
    showToast(`Optimized path ready: ${activeRoutePlan.optDist} km (${activeRoutePlan.optEta} mins)`, 'success');
  });

  // Delegated Actions on Tables & Grids
  document.addEventListener('click', (e) => {
    const trackBtn = e.target.closest('[data-track-order]');
    if (trackBtn) {
      selectedTrackingOrderId = trackBtn.dataset.trackOrder;
      navigateTo('tracking');
      return;
    }

    const editOrderBtn = e.target.closest('[data-edit-order]');
    if (editOrderBtn) {
      openOrderModal(editOrderBtn.dataset.editOrder);
      return;
    }

    const delOrderBtn = e.target.closest('[data-delete-order]');
    if (delOrderBtn) {
      const id = delOrderBtn.dataset.deleteOrder;
      openConfirmModal('Delete Order', `Are you sure you want to permanently delete order ${id}?`, () => {
        state.orders = state.orders.filter((o) => o.id !== id);
        state.payments = state.payments.filter((p) => p.orderId !== id);
        saveState();
        showToast(`Order ${id} deleted`, 'info');
        refreshAllViews();
      });
      return;
    }

    const editRestBtn = e.target.closest('[data-edit-rest]');
    if (editRestBtn) {
      openRestaurantModal(editRestBtn.dataset.editRest);
      return;
    }

    const delRestBtn = e.target.closest('[data-delete-rest]');
    if (delRestBtn) {
      const id = delRestBtn.dataset.deleteRest;
      const rest = getRestaurantById(id);
      openConfirmModal('Delete Restaurant', `Remove ${rest?.name || id} from DeliveryPro?`, () => {
        state.restaurants = state.restaurants.filter((r) => r.id !== id);
        saveState();
        showToast('Restaurant removed', 'info');
        refreshAllViews();
      });
      return;
    }

    const editPartnerBtn = e.target.closest('[data-edit-partner]');
    if (editPartnerBtn) {
      openPartnerModal(editPartnerBtn.dataset.editPartner);
      return;
    }

    const delPartnerBtn = e.target.closest('[data-delete-partner]');
    if (delPartnerBtn) {
      const id = delPartnerBtn.dataset.deletePartner;
      const dp = getPartnerById(id);
      openConfirmModal('Remove Delivery Partner', `Remove ${dp?.name || id} from the fleet?`, () => {
        state.partners = state.partners.filter((p) => p.id !== id);
        saveState();
        showToast('Delivery partner removed', 'info');
        refreshAllViews();
      });
      return;
    }

    const assignPartnerBtn = e.target.closest('[data-assign-partner]');
    if (assignPartnerBtn) {
      openAssignPartnerModal(assignPartnerBtn.dataset.assignPartner);
      return;
    }

    const refundBtn = e.target.closest('[data-refund-payment]');
    if (refundBtn) {
      const id = refundBtn.dataset.refundPayment;
      const pay = state.payments.find((p) => p.id === id);
      if (!pay) return;
      openConfirmModal('Process Simulated Refund', `Refund ${formatINR(pay.amount)} for ${pay.orderId} (${pay.method})?`, () => {
        pay.status = 'Refunded';
        saveState();
        addNotification(`Refund Issued (${pay.id})`, `${formatINR(pay.amount)} refunded for ${pay.orderId}.`);
        showToast(`Refund processed for ${pay.id}`, 'success');
        refreshAllViews();
      });
      return;
    }

    const custHistBtn = e.target.closest('[data-cust-history]');
    if (custHistBtn) {
      openCustomerHistoryModal(custHistBtn.dataset.custHistory);
      return;
    }

    const editCustBtn = e.target.closest('[data-edit-cust]');
    if (editCustBtn) {
      openCustomerModal(editCustBtn.dataset.editCust);
      return;
    }

    const delCustBtn = e.target.closest('[data-delete-cust]');
    if (delCustBtn) {
      const id = delCustBtn.dataset.deleteCust;
      const cust = getCustomerById(id);
      openConfirmModal('Delete Customer', `Delete customer profile for ${cust?.name || id}?`, () => {
        state.customers = state.customers.filter((c) => c.id !== id);
        saveState();
        showToast('Customer deleted', 'info');
        refreshAllViews();
      });
      return;
    }

    const delRevBtn = e.target.closest('[data-delete-review]');
    if (delRevBtn) {
      const id = delRevBtn.dataset.deleteReview;
      openConfirmModal('Delete Review', 'Delete this customer review?', () => {
        state.reviews = state.reviews.filter((r) => r.id !== id);
        saveState();
        showToast('Review deleted', 'info');
        refreshAllViews();
      });
    }
  });

  // Delegated Change Handlers (Inline Status Selects & Restaurant Toggle)
  document.addEventListener('change', (e) => {
    const ordSelect = e.target.closest('[data-order-status]');
    if (ordSelect) {
      updateOrderStatus(ordSelect.dataset.orderStatus, ordSelect.value);
      return;
    }

    const restToggle = e.target.closest('[data-toggle-rest]');
    if (restToggle) {
      const rest = getRestaurantById(restToggle.dataset.toggleRest);
      if (rest) {
        rest.isOpen = restToggle.checked;
        saveState();
        showToast(`${rest.name} is now ${rest.isOpen ? 'Open' : 'Closed'}`, 'info');
        refreshAllViews();
      }
      return;
    }

    const dpSelect = e.target.closest('[data-partner-status]');
    if (dpSelect) {
      const dp = getPartnerById(dpSelect.dataset.partnerStatus);
      if (dp) {
        dp.status = dpSelect.value;
        saveState();
        showToast(`${dp.name} status set to ${dp.status}`, 'info');
        refreshAllViews();
      }
      return;
    }

    const paySelect = e.target.closest('[data-payment-status]');
    if (paySelect) {
      const pay = state.payments.find((p) => p.id === paySelect.dataset.paymentStatus);
      if (pay) {
        pay.status = paySelect.value;
        saveState();
        showToast(`Payment ${pay.id} updated to ${pay.status}`, 'info');
        refreshAllViews();
      }
    }
  });

  // Modal Form & Confirmation Handlers
  document.getElementById('dynamic-modal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    clearFormErrors();
    if (activeModalSubmitHandler && activeModalSubmitHandler()) {
      closeFormModal();
    }
  });
  document.getElementById('close-form-modal-btn').addEventListener('click', closeFormModal);
  document.getElementById('cancel-form-modal-btn').addEventListener('click', closeFormModal);
  document.getElementById('form-modal').addEventListener('click', (e) => {
    if (e.target.id === 'form-modal') closeFormModal();
  });

  document.getElementById('close-history-modal-btn').addEventListener('click', () => {
    document.getElementById('history-modal').classList.add('hidden');
  });
  document.getElementById('done-history-modal-btn').addEventListener('click', () => {
    document.getElementById('history-modal').classList.add('hidden');
  });

  document.getElementById('close-confirm-modal-btn').addEventListener('click', closeConfirmModal);
  document.getElementById('cancel-confirm-btn').addEventListener('click', closeConfirmModal);
  document.getElementById('accept-confirm-btn').addEventListener('click', () => {
    if (confirmCallback) confirmCallback();
    closeConfirmModal();
  });

  // Reset Demo Data
  document.getElementById('reset-data-btn').addEventListener('click', () => {
    openConfirmModal(
      'Reset Demo Data',
      'Restore all orders, restaurants, partners, customers, payments, and reviews to the initial sample dataset?',
      () => {
        state = createInitialState();
        selectedTrackingOrderId = state.orders[0].id;
        saveState();
        applyRoleNavigation();
        refreshAllViews();
        showToast('Sample data restored', 'success');
      }
    );
  });

  // Auth Screen Wiring (Module K)
  document.getElementById('open-auth-btn').addEventListener('click', () => showAuthScreen(true));
  document.getElementById('auth-back-demo-btn').addEventListener('click', () => showAuthScreen(false));

  document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const isLogin = tab.dataset.authTab === 'login';
      document.getElementById('auth-tab-login').classList.toggle('active', isLogin);
      document.getElementById('auth-tab-register').classList.toggle('active', !isLogin);
      document.getElementById('login-form').classList.toggle('hidden', !isLogin);
      document.getElementById('register-form').classList.toggle('hidden', isLogin);
    });
  });

  document.querySelectorAll('[data-demo-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.demoRole;
      const found = state.users.find((u) => u.role === role);
      if (found) switchRoleSession(found);
    });
  });

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    clearFormErrors();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const role = document.getElementById('login-role').value;
    let valid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('login-email', 'Enter a valid email address.');
      valid = false;
    }
    if (password.length < 4) {
      setFieldError('login-password', 'Password must be at least 4 characters.');
      valid = false;
    }
    if (!valid) return;

    const existing = state.users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
    if (existing) {
      switchRoleSession(existing);
    } else {
      const nameFromEmail = email.split('@')[0].replace(/[._]/g, ' ');
      const capName = nameFromEmail.replace(/\b\w/g, (c) => c.toUpperCase());
      const newUser = { id: nextId('USR', state.users), name: capName, email, password, role, entityId: null };
      state.users.push(newUser);
      switchRoleSession(newUser);
    }
  });

  document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    clearFormErrors();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const role = document.getElementById('reg-role').value;
    const password = document.getElementById('reg-password').value;
    let valid = true;

    if (name.length < 2) { setFieldError('reg-name', 'Enter your name.'); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError('reg-email', 'Enter a valid email.'); valid = false; }
    if (password.length < 6) { setFieldError('reg-password', 'Password must be at least 6 characters.'); valid = false; }
    if (!valid) return;

    const newUser = { id: nextId('USR', state.users), name, email, password, role, entityId: null };
    state.users.push(newUser);
    if (role === 'Customer') {
      const custId = nextId('CUST', state.customers);
      state.customers.push({ id: custId, name, email, phone: '9800000000', address: 'Bengaluru, India' });
      newUser.entityId = custId;
    }
    switchRoleSession(newUser);
  });
}

// ============================================================================
// 20. BOOTSTRAP APPLICATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  bindEvents();
  applyRoleNavigation();
  refreshAllViews();
});
