/**
 * Decode Admin - Dashboard & Analytics Engine
 * Computes KPIs and paints CSS/SVG custom charts.
 */

window.DashboardCtrl = {
  /**
   * Main calculation function to generate metrics from orders
   */
  calculateMetrics: (orders) => {
    let totalRevenue = 0;
    let deliveredCount = 0;
    let pendingCount = 0;
    let cancelledCount = 0;

    orders.forEach(order => {
      if (order.OrderStatus === 'Delivered') {
        deliveredCount++;
        totalRevenue += Number(order.TotalPrice);
      } else if (order.OrderStatus === 'Pending') {
        pendingCount++;
      } else if (order.OrderStatus === 'Cancelled') {
        cancelledCount++;
      }
    });

    return {
      totalOrders: orders.length,
      totalRevenue,
      deliveredOrders: deliveredCount,
      pendingOrders: pendingCount,
      cancelledOrders: cancelledCount
    };
  },

  /**
   * Render metrics onto the KPI card UI
   */
  renderKPIs: (metrics) => {
    const elRevenue = document.getElementById('kpi-revenue');
    const elOrders = document.getElementById('kpi-orders');
    const elDelivered = document.getElementById('kpi-delivered');
    const elPending = document.getElementById('kpi-pending');
    const elCancelled = document.getElementById('kpi-cancelled');

    if (elRevenue) elRevenue.textContent = window.AppCtrl.formatCurrency(metrics.totalRevenue);
    if (elOrders) elOrders.textContent = metrics.totalOrders;
    if (elDelivered) elDelivered.textContent = metrics.deliveredOrders;
    if (elPending) elPending.textContent = metrics.pendingOrders;
    if (elCancelled) elCancelled.textContent = metrics.cancelledOrders;
  },

  /**
   * Render CSS-only bar chart for daily revenue trend
   */
  renderRevenueTrend: (orders, containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Group by Date (YYYY-MM-DD)
    const dailyData = {};
    orders.forEach(order => {
      // Parse to short YYYY-MM-DD
      const dateKey = order.Date.substring(0, 10);
      if (order.OrderStatus === 'Delivered') {
        dailyData[dateKey] = (dailyData[dateKey] || 0) + Number(order.TotalPrice);
      }
    });

    // Sort dates
    const sortedDates = Object.keys(dailyData).sort();
    const maxRevenue = Math.max(...Object.values(dailyData), 100);

    let html = '<div class="bar-chart">';
    sortedDates.forEach(date => {
      const revenue = dailyData[date];
      const percent = (revenue / maxRevenue) * 100;
      const displayDate = window.AppCtrl.formatDate(date);
      const displayRev = window.AppCtrl.formatCurrency(revenue);

      html += `
        <div class="bar-col">
          <div class="bar-wrapper" aria-label="Revenue on ${displayDate}: ${displayRev}">
            <div class="bar-fill" data-height="${percent}" style="height: 0%"></div>
          </div>
          <span class="chart-tooltip">${displayRev}</span>
          <span class="bar-label">${date.substring(5, 10)}</span>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;

    // Animate bars on mount
    setTimeout(() => {
      container.querySelectorAll('.bar-fill').forEach(bar => {
        const h = bar.getAttribute('data-height');
        bar.style.height = h + '%';
      });
    }, 50);
  },

  /**
   * Render CSS-only Conic Gradient Donut Chart for Order Status Distribution
   */
  renderStatusDistribution: (metrics, containerId, legendId) => {
    const chart = document.getElementById(containerId);
    const legend = document.getElementById(legendId);
    if (!chart) return;

    const total = metrics.deliveredOrders + metrics.pendingOrders + metrics.cancelledOrders;
    if (total === 0) return;

    const pDel = (metrics.deliveredOrders / total) * 100;
    const pPen = (metrics.pendingOrders / total) * 100;
    const pCan = (metrics.cancelledOrders / total) * 100;

    // Build conic gradient string
    // Delivered (Green): #D4EDDA, Pending (Yellow): #FFF3CD, Cancelled (Red): #F8D7DA
    // In dark mode or styled, we can use theme colors or generic soft colors:
    // We'll use CSS color variable pointers: success (Green), pending (Yellow), danger (Red)
    const successColor = getComputedStyle(document.documentElement).getPropertyValue('--color-success-text').trim() || '#155724';
    const pendingColor = getComputedStyle(document.documentElement).getPropertyValue('--color-pending-text').trim() || '#856404';
    const dangerColor = getComputedStyle(document.documentElement).getPropertyValue('--color-danger-text').trim() || '#721C24';

    const stop1 = pDel;
    const stop2 = pDel + pPen;

    chart.style.background = `conic-gradient(
      ${successColor} 0% ${stop1}%,
      ${pendingColor} ${stop1}% ${stop2}%,
      ${dangerColor} ${stop2}% 100%
    )`;

    // Update center count text
    const valSpan = chart.querySelector('.donut-value');
    if (valSpan) valSpan.textContent = total;

    // Build Legend
    if (legend) {
      legend.innerHTML = `
        <div class="legend-item">
          <span class="legend-color" style="background-color: ${successColor}"></span>
          <span>Delivered (${pDel.toFixed(0)}%)</span>
        </div>
        <div class="legend-item">
          <span class="legend-color" style="background-color: ${pendingColor}"></span>
          <span>Pending (${pPen.toFixed(0)}%)</span>
        </div>
        <div class="legend-item">
          <span class="legend-color" style="background-color: ${dangerColor}"></span>
          <span>Cancelled (${pCan.toFixed(0)}%)</span>
        </div>
      `;
    }
  },

  /**
   * Render Product Categories performance bar stack
   */
  renderCategoryPerformance: (orders, containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Calculate Category total sales
    const categories = {};
    orders.forEach(order => {
      if (order.OrderStatus === 'Delivered') {
        categories[order.Category] = (categories[order.Category] || 0) + Number(order.TotalPrice);
      }
    });

    // Sort categories by sales value desc
    const sorted = Object.entries(categories).sort((a, b) => b[1] - a[1]);
    const maxVal = sorted.length > 0 ? sorted[0][1] : 100;

    let html = '<div class="progress-list">';
    sorted.forEach(([cat, val]) => {
      const pct = (val / maxVal) * 100;
      html += `
        <div class="progress-item">
          <div class="progress-info">
            <span class="progress-name">${cat}</span>
            <span class="progress-val">${window.AppCtrl.formatCurrency(val)}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" data-width="${pct}" style="width: 0%"></div>
          </div>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;

    // Animate progress fills on mount
    setTimeout(() => {
      container.querySelectorAll('.progress-fill').forEach(bar => {
        const w = bar.getAttribute('data-width');
        bar.style.width = w + '%';
      });
    }, 50);
  },

  /**
   * Render Payment Method Distribution
   */
  renderPaymentMethodSummary: (orders, containerId, legendId) => {
    const chart = document.getElementById(containerId);
    const legend = document.getElementById(legendId);
    if (!chart) return;

    // Count payment methods
    const methods = {};
    orders.forEach(order => {
      methods[order.PaymentMethod] = (methods[order.PaymentMethod] || 0) + 1;
    });

    const total = orders.length;
    const sorted = Object.entries(methods).sort((a, b) => b[1] - a[1]);

    // Define colors for payment methods
    // We can use a combination of primary and secondary tints
    const methodColors = {
      'Credit Card': 'var(--primary)',
      'PayPal': 'var(--secondary)',
      'Bank Transfer': 'var(--text-secondary)',
      'Crypto': '#8E7E77'
    };

    // Build conic gradient dynamically
    let conicStr = '';
    let currentPct = 0;
    
    sorted.forEach(([method, count], index) => {
      const pct = (count / total) * 100;
      const color = methodColors[method] || '#CCCCCC';
      
      const start = currentPct.toFixed(1);
      currentPct += pct;
      const end = currentPct.toFixed(1);

      conicStr += `${color} ${start}% ${end}%${index < sorted.length - 1 ? ',' : ''}`;
    });

    chart.style.background = `conic-gradient(${conicStr})`;

    // Update center count text
    const valSpan = chart.querySelector('.donut-value');
    if (valSpan) valSpan.textContent = total;

    // Legend
    if (legend) {
      legend.innerHTML = sorted.map(([method, count]) => {
        const pct = ((count / total) * 100).toFixed(0);
        const color = methodColors[method] || '#CCCCCC';
        return `
          <div class="legend-item">
            <span class="legend-color" style="background-color: ${color}"></span>
            <span>${method} (${pct}%)</span>
          </div>
        `;
      }).join('');
    }
  },

  /**
   * Render truncated table of recent orders for the Dashboard main view
   */
  renderRecentOrders: (orders, tableBodyId) => {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    // Sort orders by Date desc and take top 5
    const recent = [...orders]
      .sort((a, b) => new Date(b.Date) - new Date(a.Date))
      .slice(0, 5);

    tbody.innerHTML = recent.map(order => {
      const statusBadge = order.OrderStatus === 'Delivered' ? 'badge-success' : 
                          order.OrderStatus === 'Pending' ? 'badge-pending' : 'badge-danger';

      return `
        <tr>
          <td><strong>#${order.OrderID}</strong></td>
          <td>${window.AppCtrl.formatDate(order.Date)}</td>
          <td>${order.CustomerID}</td>
          <td class="product-col">${order.Product}</td>
          <td>${window.AppCtrl.formatCurrency(order.TotalPrice)}</td>
          <td><span class="badge ${statusBadge}">${order.OrderStatus}</span></td>
        </tr>
      `;
    }).join('');
  }
};
