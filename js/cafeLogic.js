(function (root, factory) {
  const exportsObj = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = exportsObj;
  }
  if (root) {
    root.KafeLogic = exportsObj;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  function filterMenuItems(items, category) {
    if (!category || category === 'all') {
      return items.slice();
    }
    return items.filter(function (item) {
      return item.category === category;
    });
  }

  function formatINR(amount) {
    return '₹' + Math.round(amount).toLocaleString('en-IN');
  }

  function getCafeOpenStatus(now) {
    const current = now instanceof Date ? now : new Date();
    const utcMinutes = current.getUTCHours() * 60 + current.getUTCMinutes();
    const istMinutes = (utcMinutes + 330) % (24 * 60);

    const openMinutes = 8 * 60 + 30; // 8:30 AM
    const closeMinutes = 22 * 60 + 30; // 10:30 PM

    const isOpen = istMinutes >= openMinutes && istMinutes < closeMinutes;

    return isOpen
      ? {
          isOpen: true,
          statusLabel: 'Open now',
          detailLabel: 'Open daily until 10:30 PM',
        }
      : {
          isOpen: false,
          statusLabel: 'Closed',
          detailLabel: 'Opens daily at 8:30 AM IST',
        };
  }

  function validateReservationForm(input) {
    const errors = {};

    const name = String((input && input.name) || '').trim();
    if (!name || name.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }

    const contact = String((input && input.contact) || '').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(\+?\d[\d\s-]{8,14})$/;
    if (!contact || (!emailRegex.test(contact) && !phoneRegex.test(contact))) {
      errors.contact = 'Enter a valid phone number or email address.';
    }

    if (input && input.mode === 'reserve') {
      if (!String(input.date || '').trim()) {
        errors.date = 'Choose a date for your visit.';
      }
      if (!String(input.timeSlot || '').trim()) {
        errors.timeSlot = 'Select a preferred time window.';
      }
      const guestsNum = Number(input.guests);
      if (!Number.isFinite(guestsNum) || guestsNum < 1 || guestsNum > 12) {
        errors.guests = 'Party size must be between 1 and 12 guests.';
      }
    } else {
      const message = String((input && input.message) || '').trim();
      if (!message || message.length < 8) {
        errors.message = 'Write a short note (at least 8 characters).';
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
    };
  }

  return {
    filterMenuItems: filterMenuItems,
    formatINR: formatINR,
    getCafeOpenStatus: getCafeOpenStatus,
    validateReservationForm: validateReservationForm,
  };
});
