/* YAAVUM — Availability Management
   Front-end demo: data is stored in this browser's localStorage.
   Connect the load/save functions to your authenticated vendor API before production.
*/
(() => {
  "use strict";

  const STORAGE_KEY = "yaavum_vendor_availability_v1";
  const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");
  const dateKey = (date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const parseDate = (key) => {
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const todayKey = dateKey(new Date());
  const defaultWeek = DAYS.map((day, index) => ({
    day,
    enabled: index !== 0,
    start: "09:00",
    end: "18:00",
  }));

  function freshState() {
    return {
      timezone: "Asia/Kolkata",
      weekly: defaultWeek,
      blocked: {},
      special: {},
      capacity: "",
    };
  }
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return freshState();
      return {
        ...freshState(),
        ...saved,
        weekly: Array.isArray(saved.weekly) ? saved.weekly : defaultWeek,
      };
    } catch {
      return freshState();
    }
  }
  let state = loadState();
  let visibleMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1,
  );
  let selectedDate = todayKey;
  let dirty = false;

  function formatDate(
    key,
    options = {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  ) {
    return new Intl.DateTimeFormat("en-IN", {
      ...options,
      timeZone: "UTC",
    }).format(new Date(`${key}T12:00:00Z`));
  }
  function getAvailability(key) {
    if (state.blocked[key])
      return {
        type: "blocked",
        label: "Unavailable",
        hours: "Not available",
        capacity: "—",
      };
    if (state.special[key]) {
      const item = state.special[key];
      return {
        type: "special",
        label: "Special hours",
        hours: `${item.start} – ${item.end}`,
        capacity: item.capacity || state.capacity || "Not set",
        note: item.note || "",
      };
    }
    const day = state.weekly[parseDate(key).getDay()];
    if (!day || !day.enabled)
      return {
        type: "blocked",
        label: "Unavailable",
        hours: "Not available",
        capacity: "—",
      };
    return {
      type: "available",
      label: "Available",
      hours: `${day.start} – ${day.end}`,
      capacity: state.capacity || "Not set",
    };
  }
  function markDirty() {
    dirty = true;
    $("saveFeedback").textContent = "You have unsaved changes.";
  }
  function renderCalendar() {
    const year = visibleMonth.getFullYear(),
      month = visibleMonth.getMonth();
    $("monthTitle").textContent = visibleMonth.toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    });
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const previousDays = new Date(year, month, 0).getDate();
    const cells = [];
    for (let i = 0; i < 42; i++) {
      let date,
        outside = false;
      if (i < firstDay) {
        date = new Date(year, month - 1, previousDays - firstDay + i + 1);
        outside = true;
      } else if (i >= firstDay + daysInMonth) {
        date = new Date(year, month + 1, i - firstDay - daysInMonth + 1);
        outside = true;
      } else date = new Date(year, month, i - firstDay + 1);
      const key = dateKey(date),
        status = getAvailability(key);
      const classes = [
        "calendar-day",
        status.type,
        outside ? "outside" : "",
        key === selectedDate ? "selected" : "",
        key === todayKey ? "today" : "",
      ]
        .filter(Boolean)
        .join(" ");
      cells.push(`<button type="button" class="${classes}" data-date="${key}" aria-label="${formatDate(key)}: ${status.label}" ${outside ? 'data-outside="true"' : ""}>
        <span class="day-number">${date.getDate()}</span><i class="day-state"></i>
      </button>`);
    }
    $("calendarGrid").innerHTML = cells.join("");
    $("calendarGrid")
      .querySelectorAll("[data-date]")
      .forEach((button) => {
        button.addEventListener("click", () => {
          selectedDate = button.dataset.date;
          if (button.dataset.outside)
            visibleMonth = new Date(
              parseDate(selectedDate).getFullYear(),
              parseDate(selectedDate).getMonth(),
              1,
            );
          renderCalendar();
          renderSelectedDate();
        });
      });
  }
  function renderSelectedDate() {
    const status = getAvailability(selectedDate);
    $("selectedDateTitle").textContent = formatDate(selectedDate, {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    $("selectedStatus").textContent = status.label;
    $("selectedStatus").className =
      `status-pill ${status.type === "available" ? "is-available" : status.type === "blocked" ? "is-unavailable" : "is-special"}`;
    $("selectedDateHint").textContent =
      status.note ||
      (status.type === "blocked"
        ? "This date is unavailable for new enquiry and booking availability display."
        : "Review the hours and capacity for this date.");
    $("dayDetail").hidden = false;
    $("dayHours").textContent = status.hours;
    $("dayCapacity").textContent = status.capacity;
    $("dayType").textContent =
      status.type === "special"
        ? "Special hours"
        : status.type === "blocked"
          ? state.blocked[selectedDate]
            ? "Blocked date"
            : "Weekly day off"
          : "Weekly schedule";
    $("toggleBlockBtn").textContent =
      status.type === "blocked" && state.blocked[selectedDate]
        ? "Unblock this date"
        : "Block this date";
  }
  function renderWeekly() {
    $("weeklySchedule").innerHTML = state.weekly
      .map(
        (day, index) => `
      <div class="week-row" data-day-index="${index}">
        <span class="week-day">${day.day}</span>
        <div class="week-hours">
          ${
            day.enabled
              ? `<input aria-label="${day.day} start time" type="time" data-field="start" value="${day.start}">
            <span class="to">to</span><input aria-label="${day.day} end time" type="time" data-field="end" value="${day.end}">`
              : `<span class="day-off">Day off</span>`
          }
        </div>
        <label class="switch-label"><input type="checkbox" data-field="enabled" ${day.enabled ? "checked" : ""}> Working day</label>
      </div>`,
      )
      .join("");
    $("weeklySchedule")
      .querySelectorAll(".week-row")
      .forEach((row) => {
        const index = Number(row.dataset.dayIndex);
        row.querySelectorAll("input").forEach((input) =>
          input.addEventListener("change", () => {
            const field = input.dataset.field;
            if (field === "enabled") {
              state.weekly[index].enabled = input.checked;
              markDirty();
              renderWeekly();
              renderCalendar();
              renderSelectedDate();
            } else {
              state.weekly[index][field] = input.value;
              markDirty();
              if (
                state.weekly[index].start &&
                state.weekly[index].end &&
                state.weekly[index].end <= state.weekly[index].start
              ) {
                $("saveFeedback").textContent =
                  `${state.weekly[index].day}: end time must be later than start time.`;
              }
              renderCalendar();
              renderSelectedDate();
            }
          }),
        );
      });
  }
  function openDialog(dialog) {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }
  function closeDialog(dialog) {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }
  function openDateEditor() {
    const current = state.special[selectedDate];
    $("dateDialogTitle").textContent = "Edit availability";
    $("dateDialogLabel").textContent = formatDate(selectedDate);
    $("dateAvailability").value = state.blocked[selectedDate]
      ? "blocked"
      : current
        ? "special"
        : "weekly";
    $("specialStart").value = current?.start || "09:00";
    $("specialEnd").value = current?.end || "18:00";
    $("specialCapacity").value = current?.capacity || "";
    $("specialNote").value = current?.note || "";
    $("dateValidation").textContent = "";
    updateSpecialFields();
    openDialog($("dateDialog"));
  }
  function updateSpecialFields() {
    $("specialHoursFields").hidden = $("dateAvailability").value !== "special";
  }
  function validateRange(start, end) {
    if (!start || !end)
      return "Please choose both a start date and an end date.";
    if (end < start) return "End date cannot be earlier than the start date.";
    const span = (parseDate(end) - parseDate(start)) / 86400000;
    if (span > 365)
      return "Please block a maximum period of 366 days at a time.";
    return "";
  }

  $("prevMonth").addEventListener("click", () => {
    visibleMonth.setMonth(visibleMonth.getMonth() - 1);
    renderCalendar();
  });
  $("nextMonth").addEventListener("click", () => {
    visibleMonth.setMonth(visibleMonth.getMonth() + 1);
    renderCalendar();
  });
  $("todayBtn").addEventListener("click", () => {
    visibleMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    selectedDate = todayKey;
    renderCalendar();
    renderSelectedDate();
  });
  $("blockDateBtn").addEventListener("click", () => {
    $("blockStart").value = selectedDate;
    $("blockEnd").value = selectedDate;
    $("blockReason").value = "";
    $("blockValidation").textContent = "";
    openDialog($("blockDialog"));
  });
  $("editSelectedBtn").addEventListener("click", openDateEditor);
  $("toggleBlockBtn").addEventListener("click", () => {
    if (state.blocked[selectedDate]) {
      delete state.blocked[selectedDate];
      markDirty();
      renderCalendar();
      renderSelectedDate();
    } else {
      $("blockStart").value = selectedDate;
      $("blockEnd").value = selectedDate;
      $("blockReason").value = "";
      $("blockValidation").textContent = "";
      openDialog($("blockDialog"));
    }
  });
  $("dateAvailability").addEventListener("change", updateSpecialFields);
  $("dateForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const mode = $("dateAvailability").value;
    if (mode === "special") {
      const start = $("specialStart").value,
        end = $("specialEnd").value;
      if (!start || !end || end <= start) {
        $("dateValidation").textContent =
          "Please enter a valid time range. End time must be later than start time.";
        return;
      }
      state.special[selectedDate] = {
        start,
        end,
        capacity: $("specialCapacity").value,
        note: $("specialNote").value.trim(),
      };
      delete state.blocked[selectedDate];
    } else if (mode === "blocked") {
      state.blocked[selectedDate] = { reason: "Blocked from date editor" };
      delete state.special[selectedDate];
    } else {
      delete state.blocked[selectedDate];
      delete state.special[selectedDate];
    }
    markDirty();
    closeDialog($("dateDialog"));
    renderCalendar();
    renderSelectedDate();
  });
  $("blockForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const start = $("blockStart").value,
      end = $("blockEnd").value;
    const error = validateRange(start, end);
    if (error) {
      $("blockValidation").textContent = error;
      return;
    }
    let conflicts = 0;
    for (
      let date = parseDate(start);
      date <= parseDate(end);
      date.setDate(date.getDate() + 1)
    ) {
      const key = dateKey(date);
      if (state.special[key]) conflicts++;
      state.blocked[key] = { reason: $("blockReason").value.trim() };
      delete state.special[key];
    }
    selectedDate = start;
    visibleMonth = new Date(
      parseDate(start).getFullYear(),
      parseDate(start).getMonth(),
      1,
    );
    markDirty();
    $("saveFeedback").textContent = conflicts
      ? `Dates blocked. ${conflicts} special-hours date(s) were replaced.`
      : "Dates blocked. Save to publish your changes.";
    closeDialog($("blockDialog"));
    renderCalendar();
    renderSelectedDate();
  });
  document
    .querySelectorAll("[data-close]")
    .forEach((button) =>
      button.addEventListener("click", () =>
        closeDialog($(button.dataset.close)),
      ),
    );
  $("timezoneSelect").value = state.timezone;
  $("timezoneSelect").addEventListener("change", () => {
    state.timezone = $("timezoneSelect").value;
    markDirty();
  });
  $("defaultCapacity").value = state.capacity;
  $("defaultCapacity").addEventListener("change", () => {
    const value = $("defaultCapacity").value;
    if (value && (Number(value) < 1 || Number(value) > 99)) {
      $("saveFeedback").textContent = "Capacity must be between 1 and 99.";
      return;
    }
    state.capacity = value;
    markDirty();
    renderSelectedDate();
  });
  $("saveBtn").addEventListener("click", () => {
    for (const day of state.weekly) {
      if (day.enabled && (!day.start || !day.end || day.end <= day.start)) {
        $("saveFeedback").textContent =
          `Please correct ${day.day}'s working hours before saving.`;
        return;
      }
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      dirty = false;
      $("saveFeedback").textContent =
        `Availability saved on this device at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`;
    } catch {
      $("saveFeedback").textContent =
        "Unable to save in this browser. Please check storage settings.";
    }
  });

  // Mobile navigation and footer year.
  $("menuToggle").addEventListener("click", () => {
    const open = $("navLinks").classList.toggle("open");
    $("menuToggle").setAttribute("aria-expanded", String(open));
    $("menuToggle").setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation",
    );
  });
  $("currentYear").textContent = new Date().getFullYear();

  renderWeekly();
  renderCalendar();
  renderSelectedDate();
  window.addEventListener("beforeunload", (event) => {
    if (dirty) {
      event.preventDefault();
      event.returnValue = "";
    }
  });
})();
