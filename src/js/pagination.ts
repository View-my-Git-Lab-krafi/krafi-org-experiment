/**
 * Reusable Pagination Utility
 * Provides advanced pagination functionality for any paginated content
 */

export class Pagination {
  id: string;
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  maxPageNumbers: number;
  onPageChange: ((data: PaginationState) => void) | null;
  scrollTarget: string | HTMLElement | null;
  totalPages: number;
  expandedEllipsis: { left: boolean; right: boolean };

  constructor(options: PaginationOptions = {}) {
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
  init(containerId?: string) {
    const containerIdOrId = containerId || this.id;
    const container = document.getElementById(`pagination-${containerIdOrId}`);

    if (!container) {
      console.warn(
        `Pagination container #pagination-${containerIdOrId} not found`,
      );
      return null;
    }

    // Read data from container
    this.totalItems =
      parseInt(container.dataset.totalItems ?? "", 10) || this.totalItems;
    this.itemsPerPage =
      parseInt(container.dataset.itemsPerPage ?? "", 10) || this.itemsPerPage;
    this.currentPage =
      parseInt(container.dataset.currentPage ?? "", 10) || this.currentPage;
    this.maxPageNumbers =
      parseInt(container.dataset.maxPageNumbers ?? "", 10) ||
      this.maxPageNumbers;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);

    this.bindEvents(containerId || this.id);
    this.renderPageNumbers(containerId || this.id);
    this.updateNavigationState(containerId || this.id);

    return this;
  }

  /**
   * Bind event handlers
   */
  bindEvents(id: string) {
    const prefix = `pagination-${id}`;
    const container = document.getElementById(prefix);

    if (!container) return;

    // Results per page change
    const resultsPerPageSelect = document.getElementById(
      `${id}-results-per-page`,
    );

    if (resultsPerPageSelect) {
      resultsPerPageSelect.addEventListener("change", (e) => {
        const target = e.target as HTMLSelectElement;
        this.itemsPerPage = parseInt(target.value, 10);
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
        const page = parseInt((quickJumpInput as HTMLInputElement).value, 10);
        if (page >= 1 && page <= this.totalPages) {
          this.goToPage(page, id);
        }
        (quickJumpInput as HTMLInputElement).value = "";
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
  goToPage(page: number, id: string) {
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
  updateNavigationState(id: string) {
    const prevBtn = document.getElementById(
      `${id}-prev-page-btn`,
    ) as HTMLButtonElement | null;
    const nextBtn = document.getElementById(
      `${id}-next-page-btn`,
    ) as HTMLButtonElement | null;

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
  updateInfo(id: string) {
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
  renderPageNumbers(id: string) {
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
          this.goToPage(page as number, id);
        });

        fragment.appendChild(btn);
      }
    });

    container.appendChild(fragment);
  }

  /**
   * Calculate page numbers to display with smart ellipsis
   * Pattern: 1 2 3 ... 30 31 32 33 34 ... 48 49 50
   */
  calculatePageNumbers() {
    const pages = [];
    const current = this.currentPage;
    const total = this.totalPages;

    // Configuration - easy to adjust
    const CONFIG = {
      firstPages: 3, // Always show: 1, 2, 3
      lastPages: 3, // Always show: 48, 49, 50
      aroundCurrent: 2, // Show 2 pages before and after current
      minGap: 2, // Show ellipsis when gap > 2
    };

    const { firstPages, lastPages, aroundCurrent, minGap } = CONFIG;

    // Always show first pages
    const firstEnd = Math.min(firstPages + 1, total);
    for (let i = 1; i <= firstEnd; i++) {
      pages.push(i);
    }

    // Add ellipsis if gap between first and current section
    const firstSectionEnd = firstEnd;
    const currentSectionStart = Math.max(1, current - aroundCurrent);
    if (currentSectionStart - firstSectionEnd > minGap) {
      pages.push("ellipsis-left");
    }

    // Show pages around current (avoiding duplicates with first/last)
    const currentStart = Math.max(firstEnd + 1, current - aroundCurrent);
    const currentEnd = Math.min(total - lastPages + 1, current + aroundCurrent);
    for (let i = currentStart; i <= currentEnd; i++) {
      if (i > 0 && i <= total && !pages.includes(i)) {
        pages.push(i);
      }
    }

    // Add ellipsis if gap between current and last section
    const lastSectionStart = Math.max(1, total - lastPages + 1);
    const currentSectionEnd = currentEnd;
    if (lastSectionStart - currentSectionEnd > minGap) {
      pages.push("ellipsis-right");
    }

    // Always show last pages
    const lastStart = Math.max(1, total - lastPages + 1);
    const lastPageNum =
      [...pages].reverse().find((p): p is number => typeof p === "number") || 0;
    for (let i = Math.max(lastPageNum + 1, lastStart); i <= total; i++) {
      if (!pages.includes(i)) {
        pages.push(i);
      }
    }

    return pages;
  }

  /**
   * Toggle ellipsis expansion
   */
  toggleEllipsis(side: string, id: string) {
    if (side === "left") {
      this.expandedEllipsis.left = !this.expandedEllipsis.left;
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
      const state = this.getState();
      this.onPageChange({
        currentPage: state.currentPage,
        itemsPerPage: state.itemsPerPage,
        totalItems: state.totalItems,
        totalPages: state.totalPages,
        startIndex: state.startIndex,
        endIndex: state.endIndex,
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
export function createPagination(options: PaginationOptions = {}) {
  return new Pagination(options);
}

export interface PaginationOptions {
  id?: string;
  totalItems?: number;
  itemsPerPage?: number;
  currentPage?: number;
  maxPageNumbers?: number;
  onPageChange?: ((data: PaginationState) => void) | null;
  scrollTarget?: string | HTMLElement | null;
}

export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
}
