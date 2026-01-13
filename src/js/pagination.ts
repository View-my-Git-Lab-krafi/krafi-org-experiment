/**
 * Reusable Pagination Utility
 * Provides advanced pagination functionality for any paginated content
 */

export class Pagination {
  constructor(options = {}) {
    const {
      id = "pagination",
      totalItems = 0,
      itemsPerPage = 12,
      currentPage = 1,
      maxPageNumbers = 5,
      onPageChange = null,
      scrollTarget = null,
    } = options;

    this.id = id;
    this.totalItems = totalItems;
    this.itemsPerPage = itemsPerPage;
    this.currentPage = currentPage;
    this.maxPageNumbers = maxPageNumbers;
    this.onPageChange = onPageChange;
    this.scrollTarget = scrollTarget;

    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    this.expandedEllipsis = { left: false, right: false };
  }

  /**
   * Scroll to target element
   */
  scrollToTarget() {
    if (!this.scrollTarget) return;
    const target =
      typeof this.scrollTarget === "string"
        ? document.getElementById(this.scrollTarget)
        : this.scrollTarget;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /**
   * Initialize pagination for a DOM element
   */
  init(containerId) {
    const container = document.getElementById(
      `pagination-${containerId || this.id}`,
    );
    if (!container) {
      console.warn(
        `Pagination container #pagination-${containerId || this.id} not found`,
      );
      return null;
    }

    // Read data from container
    this.totalItems =
      parseInt(container.dataset.totalItems, 10) || this.totalItems;
    this.itemsPerPage =
      parseInt(container.dataset.itemsPerPage, 10) || this.itemsPerPage;
    this.currentPage =
      parseInt(container.dataset.currentPage, 10) || this.currentPage;
    this.maxPageNumbers =
      parseInt(container.dataset.maxPageNumbers, 10) || this.maxPageNumbers;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);

    this.bindEvents(containerId || this.id);
    this.renderPageNumbers(containerId || this.id);
    this.updateNavigationState(containerId || this.id);

    return this;
  }

  /**
   * Bind event handlers
   */
  bindEvents(id) {
    const prefix = `pagination-${id}`;
    const container = document.getElementById(prefix);

    if (!container) return;

    // Results per page change
    const resultsPerPageSelect = document.getElementById(
      `${id}-results-per-page`,
    );
    if (resultsPerPageSelect) {
      resultsPerPageSelect.addEventListener("change", (e) => {
        this.itemsPerPage = parseInt(e.target.value, 10);
        this.currentPage = 1;
        this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
        this.expandedEllipsis = { left: false, right: false };
        this.renderPageNumbers(id);
        this.updateNavigationState(id);
        this.updateInfo(id);
        this.notifyPageChange();
      });
    }

    // Quick jump
    const quickJumpInput = document.getElementById(`${id}-quick-jump`);
    const jumpBtn = document.getElementById(`${id}-jump-btn`);

    if (jumpBtn && quickJumpInput) {
      const handleJump = () => {
        const page = parseInt(quickJumpInput.value, 10);
        if (page >= 1 && page <= this.totalPages) {
          this.goToPage(page, id);
        }
        quickJumpInput.value = "";
      };

      jumpBtn.addEventListener("click", handleJump);
      quickJumpInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleJump();
      });
    }

    // Previous/Next buttons
    const prevBtn = document.getElementById(`${id}-prev-page-btn`);
    const nextBtn = document.getElementById(`${id}-next-page-btn`);

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (this.currentPage > 1) {
          this.goToPage(this.currentPage - 1, id);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (this.currentPage < this.totalPages) {
          this.goToPage(this.currentPage + 1, id);
        }
      });
    }
  }

  /**
   * Navigate to a specific page
   */
  goToPage(page, id) {
    if (page < 1 || page > this.totalPages) return;

    this.currentPage = page;
    this.renderPageNumbers(id);
    this.updateNavigationState(id);
    this.updateInfo(id);
    this.scrollToTarget();
    this.notifyPageChange();
  }

  /**
   * Update navigation button states
   */
  updateNavigationState(id) {
    const prevBtn = document.getElementById(`${id}-prev-page-btn`);
    const nextBtn = document.getElementById(`${id}-next-page-btn`);

    if (prevBtn) {
      prevBtn.disabled = this.currentPage === 1;
      prevBtn.classList.toggle("disabled", this.currentPage === 1);
    }

    if (nextBtn) {
      nextBtn.disabled = this.currentPage === this.totalPages;
      nextBtn.classList.toggle(
        "disabled",
        this.currentPage === this.totalPages,
      );
    }
  }

  /**
   * Update page info display
   */
  updateInfo(id) {
    const pageInfo = document.getElementById(`${id}-page-info`);
    const totalInfo = document.getElementById(`${id}-total-info`);

    if (pageInfo) {
      pageInfo.textContent = `Page ${this.currentPage} of ${this.totalPages}`;
    }

    if (totalInfo) {
      const start = (this.currentPage - 1) * this.itemsPerPage + 1;
      const end = Math.min(
        this.currentPage * this.itemsPerPage,
        this.totalItems,
      );
      totalInfo.textContent = `Showing ${start}-${end} of ${this.totalItems} items`;
    }
  }

  /**
   * Render page number buttons with ellipsis
   */
  renderPageNumbers(id) {
    const container = document.getElementById(`${id}-page-numbers`);
    if (!container) return;

    container.innerHTML = "";

    if (this.totalPages <= 1) {
      return;
    }

    const pages = this.calculatePageNumbers();
    const fragment = document.createDocumentFragment();

    pages.forEach((page) => {
      if (page === "ellipsis-left" || page === "ellipsis-right") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ellipsis-btn";
        btn.textContent = "...";
        btn.setAttribute(
          "aria-label",
          page === "ellipsis-left" ? "Show earlier pages" : "Show later pages",
        );

        const isExpanded =
          page === "ellipsis-left"
            ? this.expandedEllipsis.left
            : this.expandedEllipsis.right;
        btn.classList.toggle("expanded", isExpanded);

        btn.addEventListener("click", () => {
          this.toggleEllipsis(page === "ellipsis-left" ? "left" : "right", id);
        });

        fragment.appendChild(btn);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `page-btn ${page === this.currentPage ? "active" : ""}`;
        btn.textContent = String(page);

        if (page === this.currentPage) {
          btn.setAttribute("aria-current", "page");
        }

        btn.addEventListener("click", () => {
          this.goToPage(page, id);
        });

        fragment.appendChild(btn);
      }
    });

    container.appendChild(fragment);
  }

  /**
   * Calculate which page numbers to display
   */
  calculatePageNumbers() {
    const pages = [];
    const halfMax = Math.floor(this.maxPageNumbers / 2);

    // Ensure current page is always visible
    let startPage = Math.max(1, this.currentPage - halfMax);
    let endPage = Math.min(
      this.totalPages,
      startPage + this.maxPageNumbers - 1,
    );

    // Adjust start if we're at the end
    if (endPage - startPage + 1 < this.maxPageNumbers) {
      startPage = Math.max(1, endPage - this.maxPageNumbers + 1);
    }

    // Add ellipsis on the left
    if (startPage > 1) {
      pages.push(1);
      if (startPage > 2) {
        pages.push("ellipsis-left");
      }
    }

    // Add page range
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    // Add ellipsis on the right
    if (endPage < this.totalPages) {
      if (endPage < this.totalPages - 1) {
        pages.push("ellipsis-right");
      }
      pages.push(this.totalPages);
    }

    return pages;
  }

  /**
   * Toggle ellipsis expansion
   */
  toggleEllipsis(side, id) {
    if (side === "left") {
      this.expandedEllipsis.left = !this.expandedEllipsis.left;
      const startPage = 1;
      const endPage = Math.min(this.maxPageNumbers, this.totalPages);
      this.goToPage(endPage, id);
    } else {
      this.expandedEllipsis.right = !this.expandedEllipsis.right;
      this.goToPage(this.totalPages, id);
    }
  }

  /**
   * Notify page change callback
   */
  notifyPageChange() {
    if (typeof this.onPageChange === "function") {
      this.onPageChange({
        currentPage: this.currentPage,
        itemsPerPage: this.itemsPerPage,
        totalItems: this.totalItems,
        totalPages: this.totalPages,
      });
    }
  }

  /**
   * Get current pagination state
   */
  getState() {
    return {
      currentPage: this.currentPage,
      itemsPerPage: this.itemsPerPage,
      totalItems: this.totalItems,
      totalPages: this.totalPages,
      startIndex: (this.currentPage - 1) * this.itemsPerPage,
      endIndex: Math.min(
        this.currentPage * this.itemsPerPage - 1,
        this.totalItems - 1,
      ),
    };
  }
}

/**
 * Factory function for creating pagination instances
 */
export function createPagination(options = {}) {
  return new Pagination(options);
}
