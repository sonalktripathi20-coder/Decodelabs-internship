/**
 * Decode Admin - Shared Application Layer
 * Contains Mock data, fetchers, and UI layout bindings.
 */

// Force reload custom dataset cache if version mismatch
if (localStorage.getItem('decode-cache-ver') !== '4.0') {
  localStorage.removeItem('custom-dataset');
  localStorage.setItem('decode-cache-ver', '4.0');
}

// Fallback dataset for file:// protocol (CORS avoidance)
const FALLBACK_ORDERS = [
  {
    "OrderID": "ORD-001",
    "Date": "2026-06-01T10:15:30Z",
    "CustomerID": "CUST-101",
    "Product": "Wireless Noise-Canceling Headphones",
    "Category": "Electronics",
    "Quantity": 1,
    "UnitPrice": 199.99,
    "TotalPrice": 199.99,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "SAVE10",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-002",
    "Date": "2026-06-01T11:45:00Z",
    "CustomerID": "CUST-102",
    "Product": "Running Shoes - Zoom X",
    "Category": "Clothing",
    "Quantity": 2,
    "UnitPrice": 89.99,
    "TotalPrice": 179.98,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-003",
    "Date": "2026-06-01T14:20:10Z",
    "CustomerID": "CUST-103",
    "Product": "Ergonomic Office Chair",
    "Category": "Home & Kitchen",
    "Quantity": 1,
    "UnitPrice": 249.99,
    "TotalPrice": 249.99,
    "PaymentMethod": "Bank Transfer",
    "OrderStatus": "Pending",
    "CouponCode": "WELCOME5",
    "ReferralSource": "Direct"
  },
  {
    "OrderID": "ORD-004",
    "Date": "2026-06-02T09:30:00Z",
    "CustomerID": "CUST-104",
    "Product": "Sci-Fi Novel: Cyber Space",
    "Category": "Books",
    "Quantity": 3,
    "UnitPrice": 15.99,
    "TotalPrice": 47.97,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Email"
  },
  {
    "OrderID": "ORD-005",
    "Date": "2026-06-02T13:10:15Z",
    "CustomerID": "CUST-105",
    "Product": "Hydrating Face Serum",
    "Category": "Beauty",
    "Quantity": 2,
    "UnitPrice": 29.50,
    "TotalPrice": 59.00,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Cancelled",
    "CouponCode": "SUMMER20",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-006",
    "Date": "2026-06-02T16:05:40Z",
    "CustomerID": "CUST-106",
    "Product": "Yoga Mat Extra Thick",
    "Category": "Sports",
    "Quantity": 1,
    "UnitPrice": 35.00,
    "TotalPrice": 35.00,
    "PaymentMethod": "Crypto",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-007",
    "Date": "2026-06-03T08:12:00Z",
    "CustomerID": "CUST-107",
    "Product": "Mechanical Keyboard Pro",
    "Category": "Electronics",
    "Quantity": 1,
    "UnitPrice": 129.99,
    "TotalPrice": 129.99,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "SAVE10",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-008",
    "Date": "2026-06-03T10:45:30Z",
    "CustomerID": "CUST-108",
    "Product": "Slim Fit Denim Jacket",
    "Category": "Clothing",
    "Quantity": 1,
    "UnitPrice": 75.00,
    "TotalPrice": 75.00,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Pending",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-009",
    "Date": "2026-06-03T12:30:15Z",
    "CustomerID": "CUST-109",
    "Product": "Non-Stick Fry Pan 10 Inch",
    "Category": "Home & Kitchen",
    "Quantity": 1,
    "UnitPrice": 45.00,
    "TotalPrice": 45.00,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Email"
  },
  {
    "OrderID": "ORD-010",
    "Date": "2026-06-03T15:20:00Z",
    "CustomerID": "CUST-110",
    "Product": "Introduction to Algorithms",
    "Category": "Books",
    "Quantity": 1,
    "UnitPrice": 89.99,
    "TotalPrice": 89.99,
    "PaymentMethod": "Bank Transfer",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Direct"
  },
  {
    "OrderID": "ORD-011",
    "Date": "2026-06-03T17:40:10Z",
    "CustomerID": "CUST-111",
    "Product": "Organic Clay Face Mask",
    "Category": "Beauty",
    "Quantity": 3,
    "UnitPrice": 18.00,
    "TotalPrice": 54.00,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Cancelled",
    "CouponCode": "SUMMER20",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-012",
    "Date": "2026-06-04T09:10:00Z",
    "CustomerID": "CUST-112",
    "Product": "Adjustable Dumbbells Set",
    "Category": "Sports",
    "Quantity": 1,
    "UnitPrice": 299.99,
    "TotalPrice": 299.99,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Pending",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-013",
    "Date": "2026-06-04T11:25:45Z",
    "CustomerID": "CUST-113",
    "Product": "Smart Watch Series X",
    "Category": "Electronics",
    "Quantity": 1,
    "UnitPrice": 349.99,
    "TotalPrice": 349.99,
    "PaymentMethod": "Crypto",
    "OrderStatus": "Delivered",
    "CouponCode": "WELCOME5",
    "ReferralSource": "Direct"
  },
  {
    "OrderID": "ORD-014",
    "Date": "2026-06-04T13:40:00Z",
    "CustomerID": "CUST-114",
    "Product": "V-Neck Cotton T-Shirt",
    "Category": "Clothing",
    "Quantity": 5,
    "UnitPrice": 19.99,
    "TotalPrice": 99.95,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-015",
    "Date": "2026-06-04T15:55:00Z",
    "CustomerID": "CUST-115",
    "Product": "Stainless Steel Water Bottle",
    "Category": "Home & Kitchen",
    "Quantity": 2,
    "UnitPrice": 24.99,
    "TotalPrice": 49.98,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Email"
  },
  {
    "OrderID": "ORD-016",
    "Date": "2026-06-04T18:15:30Z",
    "CustomerID": "CUST-116",
    "Product": "History of Art (Hardcover)",
    "Category": "Books",
    "Quantity": 1,
    "UnitPrice": 49.99,
    "TotalPrice": 49.99,
    "PaymentMethod": "Bank Transfer",
    "OrderStatus": "Pending",
    "CouponCode": "",
    "ReferralSource": "Direct"
  },
  {
    "OrderID": "ORD-017",
    "Date": "2026-06-04T20:30:00Z",
    "CustomerID": "CUST-117",
    "Product": "Matte Lipstick Classic Red",
    "Category": "Beauty",
    "Quantity": 2,
    "UnitPrice": 22.00,
    "TotalPrice": 44.00,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "SAVE10",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-018",
    "Date": "2026-06-05T08:00:15Z",
    "CustomerID": "CUST-118",
    "Product": "Resistance Bands Set",
    "Category": "Sports",
    "Quantity": 2,
    "UnitPrice": 15.00,
    "TotalPrice": 30.00,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-019",
    "Date": "2026-06-05T09:45:00Z",
    "CustomerID": "CUST-119",
    "Product": "4K Ultra HD Monitor 27\"",
    "Category": "Electronics",
    "Quantity": 1,
    "UnitPrice": 289.99,
    "TotalPrice": 289.99,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-020",
    "Date": "2026-06-05T11:15:30Z",
    "CustomerID": "CUST-120",
    "Product": "Leather Bomber Jacket",
    "Category": "Clothing",
    "Quantity": 1,
    "UnitPrice": 180.00,
    "TotalPrice": 180.00,
    "PaymentMethod": "Bank Transfer",
    "OrderStatus": "Pending",
    "CouponCode": "WELCOME5",
    "ReferralSource": "Direct"
  },
  {
    "OrderID": "ORD-021",
    "Date": "2026-06-05T13:00:00Z",
    "CustomerID": "CUST-121",
    "Product": "Espresso Machine Pro",
    "Category": "Home & Kitchen",
    "Quantity": 1,
    "UnitPrice": 599.99,
    "TotalPrice": 599.99,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "SAVE10",
    "ReferralSource": "Email"
  },
  {
    "OrderID": "ORD-022",
    "Date": "2026-06-05T14:40:15Z",
    "CustomerID": "CUST-122",
    "Product": "The Great Gatsby",
    "Category": "Books",
    "Quantity": 1,
    "UnitPrice": 12.50,
    "TotalPrice": 12.50,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-023",
    "Date": "2026-06-05T16:10:00Z",
    "CustomerID": "CUST-123",
    "Product": "Shampoo & Conditioner Set",
    "Category": "Beauty",
    "Quantity": 1,
    "UnitPrice": 38.00,
    "TotalPrice": 38.00,
    "PaymentMethod": "Crypto",
    "OrderStatus": "Cancelled",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-024",
    "Date": "2026-06-05T18:00:00Z",
    "CustomerID": "CUST-124",
    "Product": "Sports Running Socks (3 pack)",
    "Category": "Sports",
    "Quantity": 3,
    "UnitPrice": 9.99,
    "TotalPrice": 29.97,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Email"
  },
  {
    "OrderID": "ORD-025",
    "Date": "2026-06-05T19:30:10Z",
    "CustomerID": "CUST-125",
    "Product": "Bluetooth Speaker Waterproof",
    "Category": "Electronics",
    "Quantity": 2,
    "UnitPrice": 59.99,
    "TotalPrice": 119.98,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-026",
    "Date": "2026-06-05T21:00:00Z",
    "CustomerID": "CUST-126",
    "Product": "Summer Maxi Dress",
    "Category": "Clothing",
    "Quantity": 1,
    "UnitPrice": 65.00,
    "TotalPrice": 65.00,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Pending",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-027",
    "Date": "2026-06-06T08:30:15Z",
    "CustomerID": "CUST-127",
    "Product": "Digital Air Fryer XL",
    "Category": "Home & Kitchen",
    "Quantity": 1,
    "UnitPrice": 149.99,
    "TotalPrice": 149.99,
    "PaymentMethod": "Bank Transfer",
    "OrderStatus": "Delivered",
    "CouponCode": "SAVE10",
    "ReferralSource": "Direct"
  },
  {
    "OrderID": "ORD-028",
    "Date": "2026-06-06T09:45:00Z",
    "CustomerID": "CUST-128",
    "Product": "World Atlas Atlas Book",
    "Category": "Books",
    "Quantity": 1,
    "UnitPrice": 35.00,
    "TotalPrice": 35.00,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-029",
    "Date": "2026-06-06T11:00:20Z",
    "CustomerID": "CUST-129",
    "Product": "Moisturizing Cream 100ml",
    "Category": "Beauty",
    "Quantity": 2,
    "UnitPrice": 24.50,
    "TotalPrice": 49.00,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-030",
    "Date": "2026-06-06T12:15:30Z",
    "CustomerID": "CUST-130",
    "Product": "Basketball Official Size",
    "Category": "Sports",
    "Quantity": 1,
    "UnitPrice": 29.99,
    "TotalPrice": 29.99,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Cancelled",
    "CouponCode": "",
    "ReferralSource": "Email"
  },
  {
    "OrderID": "ORD-031",
    "Date": "2026-06-06T13:30:00Z",
    "CustomerID": "CUST-131",
    "Product": "Wireless Charging Pad",
    "Category": "Electronics",
    "Quantity": 3,
    "UnitPrice": 19.99,
    "TotalPrice": 59.97,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "WELCOME5",
    "ReferralSource": "Direct"
  },
  {
    "OrderID": "ORD-032",
    "Date": "2026-06-06T14:45:10Z",
    "CustomerID": "CUST-132",
    "Product": "Fleece Hoodie Sweatshirt",
    "Category": "Clothing",
    "Quantity": 1,
    "UnitPrice": 55.00,
    "TotalPrice": 55.00,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Pending",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-033",
    "Date": "2026-06-06T16:00:15Z",
    "CustomerID": "CUST-133",
    "Product": "Memory Foam Pillow Set",
    "Category": "Home & Kitchen",
    "Quantity": 2,
    "UnitPrice": 39.99,
    "TotalPrice": 79.98,
    "PaymentMethod": "Bank Transfer",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-034",
    "Date": "2026-06-06T17:15:30Z",
    "CustomerID": "CUST-134",
    "Product": "Self-Help Best Seller",
    "Category": "Books",
    "Quantity": 1,
    "UnitPrice": 19.99,
    "TotalPrice": 19.99,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Email"
  },
  {
    "OrderID": "ORD-035",
    "Date": "2026-06-06T18:30:00Z",
    "CustomerID": "CUST-135",
    "Product": "Professional Hair Dryer",
    "Category": "Beauty",
    "Quantity": 1,
    "UnitPrice": 85.00,
    "TotalPrice": 85.00,
    "PaymentMethod": "Crypto",
    "OrderStatus": "Delivered",
    "CouponCode": "SAVE10",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-036",
    "Date": "2026-06-06T19:40:00Z",
    "CustomerID": "CUST-136",
    "Product": "Tennis Racket Elite",
    "Category": "Sports",
    "Quantity": 1,
    "UnitPrice": 120.00,
    "TotalPrice": 120.00,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  },
  {
    "OrderID": "ORD-037",
    "Date": "2026-06-06T20:15:20Z",
    "CustomerID": "CUST-137",
    "Product": "USB-C Hub Multiport",
    "Category": "Electronics",
    "Quantity": 2,
    "UnitPrice": 34.99,
    "TotalPrice": 69.98,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Pending",
    "CouponCode": "",
    "ReferralSource": "Direct"
  },
  {
    "OrderID": "ORD-038",
    "Date": "2026-06-06T20:30:15Z",
    "CustomerID": "CUST-138",
    "Product": "Chino Pants Slim Fit",
    "Category": "Clothing",
    "Quantity": 2,
    "UnitPrice": 45.00,
    "TotalPrice": 90.00,
    "PaymentMethod": "Credit Card",
    "OrderStatus": "Delivered",
    "CouponCode": "SAVE10",
    "ReferralSource": "Email"
  },
  {
    "OrderID": "ORD-039",
    "Date": "2026-06-06T20:45:10Z",
    "CustomerID": "CUST-139",
    "Product": "Electric Kettle Stainless",
    "Category": "Home & Kitchen",
    "Quantity": 1,
    "UnitPrice": 29.99,
    "TotalPrice": 29.99,
    "PaymentMethod": "PayPal",
    "OrderStatus": "Delivered",
    "CouponCode": "",
    "ReferralSource": "Google"
  },
  {
    "OrderID": "ORD-040",
    "Date": "2026-06-06T21:00:00Z",
    "CustomerID": "CUST-140",
    "Product": "The Alchemist",
    "Category": "Books",
    "Quantity": 1,
    "UnitPrice": 14.99,
    "TotalPrice": 14.99,
    "PaymentMethod": "Bank Transfer",
    "OrderStatus": "Cancelled",
    "CouponCode": "",
    "ReferralSource": "Social Media"
  }
];

window.AppCtrl = {
  /**
   * Loads orders.json, fallback to embedded mock array on CORS/fetch failure
   * @returns {Promise<Array>}
   */
  fetchOrders: async () => {
    // Attempt to connect to live backend API first (Project 2 Integration)
    try {
      const response = await fetch('http://localhost:3000/api/orders', {
        headers: {
          'X-API-Key': 'decode-key-2026'
        }
      });
      if (response.ok) {
        const payload = await response.json();
        console.log("Successfully connected to live DECODE REST API. Loaded orders from database.json.");
        return payload.data; // The API wraps the response array inside the "data" field
      }
    } catch (apiError) {
      console.log("Live backend server not running. Falling back to local/cached data source.", apiError.message);
    }

    const customDataset = localStorage.getItem('custom-dataset');
    if (customDataset) {
      try {
        if (customDataset.trim().startsWith('OrderID')) {
          return window.AppCtrl.parseTSV(customDataset);
        }
        return JSON.parse(customDataset);
      } catch (e) {
        console.error("Error parsing custom-dataset from localStorage", e);
      }
    }

    try {
      const response = await fetch('assets/data/orders.json');
      if (!response.ok) throw new Error('Fetch failed');
      const text = await response.text();
      
      // Cache the dataset in localStorage so file:// protocol works next time
      try {
        localStorage.setItem('custom-dataset', text);
      } catch (storeError) {
        console.warn("Failed to cache dataset in localStorage (quota exceeded?):", storeError);
      }

      if (text.trim().startsWith('OrderID')) {
        return window.AppCtrl.parseTSV(text);
      }
      return JSON.parse(text);
    } catch (e) {
      console.warn("Falling back to local embedded array (CORS or network issues).", e);
      return FALLBACK_ORDERS;
    }
  },

  /**
   * Parses TSV text into an array of order objects
   * @param {string} tsvText
   * @returns {Array}
   */
  parseTSV: (tsvText) => {
    const lines = tsvText.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length === 0) return [];
    
    const headers = lines[0].split('\t').map(h => h.trim());
    const orders = [];
    
    const getCategory = (product) => {
      const p = product.toLowerCase();
      if (p.includes('monitor') || p.includes('phone') || p.includes('tablet') || p.includes('laptop')) {
        return 'Electronics';
      }
      if (p.includes('chair') || p.includes('desk')) {
        return 'Furniture';
      }
      if (p.includes('printer')) {
        return 'Office Supplies';
      }
      return 'Other';
    };

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split('\t');
      if (values.length < headers.length) continue;
      
      const order = {};
      headers.forEach((header, index) => {
        let val = values[index] ? values[index].trim() : '';
        if (header === 'Quantity' || header === 'ItemsInCart') {
          const num = parseInt(val, 10);
          order[header] = isNaN(num) ? val : num;
        } else if (header === 'UnitPrice' || header === 'TotalPrice') {
          const num = parseFloat(val);
          order[header] = isNaN(num) ? val : num;
        } else {
          order[header] = val;
        }
      });
      
      if (!order.Category && order.Product) {
        order.Category = getCategory(order.Product);
      }
      orders.push(order);
    }
    return orders;
  },

  /**
   * Shared Formatting Helpers
   */
  formatCurrency: (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  },

  formatDate: (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  },

  formatDateTime: (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  /**
   * Custom Premium Toast Notifier
   */
  showToast: (message, type = 'success') => {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
        pointer-events: none;
      `;
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'animate-fade-in';
    
    let bgColor = 'var(--primary)';
    let textColor = '#FFFFFF';
    let borderColor = 'var(--border-color)';
    
    if (type === 'success') {
      bgColor = 'var(--color-success)';
      textColor = 'var(--color-success-text)';
      borderColor = 'var(--color-success-text)';
    } else if (type === 'info') {
      bgColor = 'var(--color-pending)';
      textColor = 'var(--color-pending-text)';
      borderColor = 'var(--color-pending-text)';
    }

    toast.style.cssText = `
      background-color: ${bgColor};
      color: ${textColor};
      padding: 12px 20px;
      border-radius: var(--radius-sm);
      box-shadow: var(--shadow-md);
      font-weight: 600;
      font-size: 0.9rem;
      pointer-events: auto;
      transition: opacity 0.4s ease, transform 0.4s ease;
      min-width: 250px;
      border: 1px solid ${borderColor};
    `;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      setTimeout(() => {
        toast.remove();
      }, 500);
    }, 3000);
  },

  /**
   * Render Navigation highlight dynamically based on active page name
   */
  initNavigation: () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });

    // Wire up global page elements like mobile toggle if any
    const notificationBtn = document.querySelector('.notification-trigger');
    if (notificationBtn) {
      notificationBtn.addEventListener('click', () => {
        window.AppCtrl.showToast('All systems operational. 0 unread alerts.', 'info');
      });
    }
  }
};

// Auto init nav highlight on DOM load
document.addEventListener('DOMContentLoaded', () => {
  window.AppCtrl.initNavigation();
});
