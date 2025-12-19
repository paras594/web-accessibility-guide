window.onload = function () {
  // First Tab - Start at the first focusable element
  let firstTab = true;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && firstTab) {
      e.preventDefault();
      document.getElementById("firstFocus").focus();
      firstTab = false;
    }
  });

  const firstFocus = document.getElementById("firstFocus");

  // Focus firstFocus button when window is clicked
  window.addEventListener("click", (e) => {
    // Only focus if click is not on an interactive element
    const isInteractive = e.target.matches(
      'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (!isInteractive) {
      setTimeout(() => {
        firstFocus.focus();
      }, 0);
    }
  });

  // Also focus firstFocus button when window regains focus
  window.addEventListener("focus", () => {
    setTimeout(() => {
      firstFocus.focus();
    }, 0);
  });

  // Modal - Keyboard Accessibility
  const openBtn = document.getElementById("openModal");
  const closeBtn = document.getElementById("closeModal");
  const modal = document.getElementById("modal");

  let lastFocusedElement;

  openBtn.addEventListener("click", () => {
    lastFocusedElement = document.activeElement;
    modal.classList.add("open");
    closeBtn.focus();
  });

  closeBtn.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.remove("open");
    lastFocusedElement.focus();
  }

  // ============================================
  // Dropdown Menu - Keyboard Accessibility
  // ============================================
  const dropdownButton = document.getElementById("dropdownButton");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const dropdownItems = dropdownMenu.querySelectorAll("[role='menuitem']");

  let currentDropdownIndex = -1;

  function openDropdown() {
    dropdownMenu.classList.add("open");
    dropdownButton.setAttribute("aria-expanded", "true");
    currentDropdownIndex = -1;
    // Focus first item
    if (dropdownItems.length > 0) {
      currentDropdownIndex = 0;
      dropdownItems[0].focus();
      dropdownItems[0].tabIndex = 0;
    }
  }

  function closeDropdown() {
    dropdownMenu.classList.remove("open");
    dropdownButton.setAttribute("aria-expanded", "false");
    dropdownItems.forEach((item) => {
      item.tabIndex = -1;
    });
    currentDropdownIndex = -1;
    dropdownButton.focus();
  }

  dropdownButton.addEventListener("click", () => {
    if (dropdownMenu.classList.contains("open")) {
      closeDropdown();
    } else {
      openDropdown();
    }
  });

  dropdownButton.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
      e.preventDefault();
      if (!dropdownMenu.classList.contains("open")) {
        openDropdown();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!dropdownMenu.classList.contains("open")) {
        openDropdown();
        // Focus last item
        currentDropdownIndex = dropdownItems.length - 1;
        dropdownItems[currentDropdownIndex].focus();
        dropdownItems[currentDropdownIndex].tabIndex = 0;
      }
    }
  });

  dropdownItems.forEach((item, index) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      alert(`Selected: ${item.textContent}`);
      closeDropdown();
    });

    item.addEventListener("keydown", (e) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          currentDropdownIndex =
            (currentDropdownIndex + 1) % dropdownItems.length;
          dropdownItems[currentDropdownIndex].focus();
          break;
        case "ArrowUp":
          e.preventDefault();
          currentDropdownIndex =
            currentDropdownIndex <= 0
              ? dropdownItems.length - 1
              : currentDropdownIndex - 1;
          dropdownItems[currentDropdownIndex].focus();
          break;
        case "Home":
          e.preventDefault();
          currentDropdownIndex = 0;
          dropdownItems[0].focus();
          break;
        case "End":
          e.preventDefault();
          currentDropdownIndex = dropdownItems.length - 1;
          dropdownItems[currentDropdownIndex].focus();
          break;
        case "Escape":
          e.preventDefault();
          closeDropdown();
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          item.click();
          break;
      }
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (
      !dropdownButton.contains(e.target) &&
      !dropdownMenu.contains(e.target)
    ) {
      closeDropdown();
      // focus the clicked element
      e.target.focus();
    }
  });

  // ============================================
  // Tooltip - Keyboard Accessibility
  // ============================================
  const tooltipTrigger = document.getElementById("tooltipTrigger");
  const tooltip = document.getElementById("tooltip");

  function showTooltip() {
    tooltip.classList.add("show");
    tooltip.setAttribute("aria-hidden", "false");
    tooltipTrigger.setAttribute("aria-expanded", "true");
  }

  function hideTooltip() {
    tooltip.classList.remove("show");
    tooltip.setAttribute("aria-hidden", "true");
    tooltipTrigger.setAttribute("aria-expanded", "false");
  }

  tooltipTrigger.addEventListener("focus", showTooltip);
  tooltipTrigger.addEventListener("blur", hideTooltip);
  tooltipTrigger.addEventListener("mouseenter", showTooltip);
  tooltipTrigger.addEventListener("mouseleave", hideTooltip);

  // ============================================
  // Popover - Keyboard Accessibility
  // ============================================
  const popoverTrigger = document.getElementById("popoverTrigger");
  const popover = document.getElementById("popover");
  const popoverClose = document.getElementById("popoverClose");
  const popoverFocusableElements = popover.querySelectorAll(
    "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
  );
  const firstPopoverElement = popoverFocusableElements[0];
  const lastPopoverElement =
    popoverFocusableElements[popoverFocusableElements.length - 1];

  let lastPopoverFocusedElement;

  function openPopover() {
    lastPopoverFocusedElement = document.activeElement;
    popover.classList.add("show");
    popover.setAttribute("aria-hidden", "false");
    popoverTrigger.setAttribute("aria-expanded", "true");
    // Focus first focusable element
    if (firstPopoverElement) {
      firstPopoverElement.focus();
    }
  }

  function closePopover() {
    popover.classList.remove("show");
    popover.setAttribute("aria-hidden", "true");
    popoverTrigger.setAttribute("aria-expanded", "false");
    if (lastPopoverFocusedElement) {
      lastPopoverFocusedElement.focus();
    }
  }

  popoverTrigger.addEventListener("click", () => {
    if (popover.classList.contains("show")) {
      closePopover();
    } else {
      openPopover();
    }
  });

  popoverTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!popover.classList.contains("show")) {
        openPopover();
      }
    }
  });

  popoverClose.addEventListener("click", closePopover);

  // Handle Escape key to close popover
  popover.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popover.classList.contains("show")) {
      closePopover();
    }
  });

  // Note: Popovers typically don't trap focus like modals do
  // Users should be able to Tab away to other page elements
  // If you need focus trapping, uncomment the code below:
  /*
      popover.addEventListener("keydown", (e) => {
        if (!popover.classList.contains("show")) return;
        
        if (e.key === "Tab") {
          if (e.shiftKey) {
            // Shift + Tab - going backwards
            if (document.activeElement === firstPopoverElement) {
              e.preventDefault();
              lastPopoverElement.focus();
            }
          } else {
            // Tab - going forwards
            if (document.activeElement === lastPopoverElement) {
              e.preventDefault();
              firstPopoverElement.focus();
            }
          }
        }
      });
      */

  // Close popover when clicking outside
  document.addEventListener("click", (e) => {
    if (
      !popoverTrigger.contains(e.target) &&
      !popover.contains(e.target) &&
      popover.classList.contains("show")
    ) {
      closePopover();
    }
  });
};
