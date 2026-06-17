/**
 * Decode Admin - Filters & pagination module
 */

class DataFilter {
  constructor(data, options = {}) {
    this.originalData = [...data];
    this.filteredData = [...data];
    this.pageSize = options.pageSize || 10;
    this.currentPage = 1;
    
    // Default filters
    this.searchQuery = '';
    this.statusFilter = '';
    this.paymentFilter = '';
    
    // Sorting defaults
    this.sortBy = options.sortBy || 'Date'; // 'Date' or 'Price'
    this.sortOrder = options.sortOrder || 'desc'; // 'asc' or 'desc'
    
    this.onUpdate = options.onUpdate || (() => {});
  }

  setSearch(query) {
    this.searchQuery = query.toLowerCase().trim();
    this.currentPage = 1;
    this.applyFilters();
  }

  setStatusFilter(status) {
    this.statusFilter = status;
    this.currentPage = 1;
    this.applyFilters();
  }

  setPaymentFilter(payment) {
    this.paymentFilter = payment;
    this.currentPage = 1;
    this.applyFilters();
  }

  setSorting(sortBy, sortOrder) {
    this.sortBy = sortBy;
    this.sortOrder = sortOrder;
    this.applyFilters();
  }

  setPage(page) {
    const max = this.getMaxPages();
    if (page >= 1 && page <= max) {
      this.currentPage = page;
      this.onUpdate();
    }
  }

  nextPage() {
    this.setPage(this.currentPage + 1);
  }

  prevPage() {
    this.setPage(this.currentPage - 1);
  }

  getMaxPages() {
    return Math.max(1, Math.ceil(this.filteredData.length / this.pageSize));
  }

  getPaginatedData() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredData.slice(start, start + this.pageSize);
  }

  applyFilters() {
    this.filteredData = this.originalData.filter(item => {
      // 1. Search text match (checks multiple fields)
      let matchesSearch = true;
      if (this.searchQuery) {
        matchesSearch = (
          (item.OrderID && item.OrderID.toLowerCase().includes(this.searchQuery)) ||
          (item.Product && item.Product.toLowerCase().includes(this.searchQuery)) ||
          (item.CustomerID && item.CustomerID.toLowerCase().includes(this.searchQuery)) ||
          (item.Category && item.Category.toLowerCase().includes(this.searchQuery))
        );
      }

      // 2. Status match
      let matchesStatus = true;
      if (this.statusFilter) {
        matchesStatus = (item.OrderStatus === this.statusFilter);
      }

      // 3. Payment Method match
      let matchesPayment = true;
      if (this.paymentFilter) {
        matchesPayment = (item.PaymentMethod === this.paymentFilter);
      }

      return matchesSearch && matchesStatus && matchesPayment;
    });

    // Apply sorting
    this.filteredData.sort((a, b) => {
      let valA, valB;

      if (this.sortBy === 'Date') {
        valA = new Date(a.Date);
        valB = new Date(b.Date);
      } else if (this.sortBy === 'Price' || this.sortBy === 'TotalPrice') {
        valA = Number(a.TotalPrice || a.UnitPrice);
        valB = Number(b.TotalPrice || b.UnitPrice);
      } else {
        // Generic alphabetical sort
        valA = a[this.sortBy];
        valB = b[this.sortBy];
      }

      if (valA < valB) return this.sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    this.onUpdate();
  }
}

window.DataFilter = DataFilter;
