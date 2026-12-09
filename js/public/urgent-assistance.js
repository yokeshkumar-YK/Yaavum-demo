/* =========================================
   YAAVUM - URGENT ASSISTANCE
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =======================================
     ELEMENTS
  ======================================= */

  const emergencyOptions = document.getElementById("emergencyOptions");
  const contactMethods = document.getElementById("contactMethods");
  const urgentFormPanel = document.getElementById("urgentFormPanel");
  const urgentConfirmation = document.getElementById("urgentConfirmation");

  const selectedSituationTitle = document.getElementById(
    "selectedSituationTitle",
  );

  const urgentRequestForm = document.getElementById("urgentRequestForm");

  const openQuickForm = document.getElementById("openQuickForm");
  const openVoiceForm = document.getElementById("openVoiceForm");
  const changeSituation = document.getElementById("changeSituation");

  const startRecording = document.getElementById("startRecording");
  const stopRecording = document.getElementById("stopRecording");
  const recordingStatus = document.getElementById("recordingStatus");

  const voicePlayback = document.getElementById("voicePlayback");
  const removeRecording = document.getElementById("removeRecording");

  const submitButton = urgentRequestForm?.querySelector(".submit-urgent");

  /* =======================================
     STATE
  ======================================= */

  let selectedSituation = null;

  let mediaRecorder = null;
  let mediaStream = null;
  let audioChunks = [];
  let audioBlob = null;
  let audioUrl = null;

  let recordingTimer = null;
  let recordingSeconds = 0;

  /* =======================================
     SITUATION DATA
  ======================================= */

  const situationTitles = {
    funeral: "Funeral & last rites assistance",
    religious: "Immediate religious ceremony assistance",
    family: "Urgent family gathering assistance",
    vendor: "Vendor cancellation assistance",
    venue: "Urgent venue or event setup assistance",
    memorial: "Memorial / prayer meeting assistance",
    other: "Other urgent situation",
  };

  /* =======================================
     SELECT EMERGENCY SITUATION
  ======================================= */

  emergencyOptions?.addEventListener("click", (event) => {
    const selectedButton = event.target.closest(".emergency-option");

    if (!selectedButton) return;

    const situation = selectedButton.dataset.type;

    if (!situation) return;

    selectedSituation = situation;

    // Remove previous selection.
    emergencyOptions.querySelectorAll(".emergency-option").forEach((button) => {
      button.classList.remove("selected");
      button.setAttribute("aria-pressed", "false");
    });

    // Add selected state.
    selectedButton.classList.add("selected");
    selectedButton.setAttribute("aria-pressed", "true");

    // Update heading.
    if (selectedSituationTitle) {
      selectedSituationTitle.textContent =
        situationTitles[situation] || "Share a few details";
    }

    // Display next step.
    contactMethods?.classList.remove("hidden");

    urgentFormPanel?.classList.add("hidden");
    urgentConfirmation?.classList.add("hidden");

    // Scroll to contact options.
    setTimeout(() => {
      contactMethods?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  });

  /* =======================================
     OPEN QUICK FORM
  ======================================= */

  openQuickForm?.addEventListener("click", () => {
    showUrgentForm();
  });

  /* =======================================
     OPEN VOICE FORM
  ======================================= */

  openVoiceForm?.addEventListener("click", () => {
    showUrgentForm();

    setTimeout(() => {
      document.querySelector(".voice-card")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 350);
  });

  /* =======================================
     SHOW FORM
  ======================================= */

  function showUrgentForm() {
    if (!selectedSituation) return;

    urgentFormPanel?.classList.remove("hidden");

    urgentConfirmation?.classList.add("hidden");

    setTimeout(() => {
      urgentFormPanel?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  /* =======================================
     CHANGE SITUATION
  ======================================= */

  changeSituation?.addEventListener("click", () => {
    urgentFormPanel?.classList.add("hidden");

    contactMethods?.classList.add("hidden");

    urgentConfirmation?.classList.add("hidden");

    emergencyOptions
      ?.querySelectorAll(".emergency-option")
      .forEach((button) => {
        button.classList.remove("selected");
        button.setAttribute("aria-pressed", "false");
      });

    selectedSituation = null;

    emergencyOptions?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  });

  /* =======================================
     VOICE RECORDING SUPPORT
  ======================================= */

  startRecording?.addEventListener("click", async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      updateRecordingStatus(
        "Voice recording is not supported in this browser.",
        false,
      );

      return;
    }

    try {
      // Request microphone permission.
      mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      audioChunks = [];

      mediaRecorder = new MediaRecorder(mediaStream);

      mediaRecorder.addEventListener("dataavailable", (event) => {
        if (event.data && event.data.size > 0) {
          audioChunks.push(event.data);
        }
      });

      mediaRecorder.addEventListener("stop", () => {
        audioBlob = new Blob(audioChunks, {
          type: mediaRecorder.mimeType || "audio/webm",
        });

        if (audioUrl) {
          URL.revokeObjectURL(audioUrl);
        }

        audioUrl = URL.createObjectURL(audioBlob);

        if (voicePlayback) {
          voicePlayback.src = audioUrl;
          voicePlayback.classList.remove("hidden");
        }

        removeRecording?.classList.remove("hidden");

        updateRecordingStatus("Voice message recorded successfully.", false);

        stopMicrophone();
      });

      mediaRecorder.start();

      recordingSeconds = 0;

      startRecording.disabled = true;
      stopRecording.disabled = false;

      startRecording.classList.add("recording");

      updateRecordingStatus("Recording: 00:00", true);

      recordingTimer = setInterval(() => {
        recordingSeconds++;

        const minutes = String(Math.floor(recordingSeconds / 60)).padStart(
          2,
          "0",
        );

        const seconds = String(recordingSeconds % 60).padStart(2, "0");

        updateRecordingStatus(`Recording: ${minutes}:${seconds}`, true);
      }, 1000);
    } catch (error) {
      console.error("Microphone error:", error);

      updateRecordingStatus("Microphone access denied or unavailable.", false);
    }
  });

  /* =======================================
     STOP RECORDING
  ======================================= */

  stopRecording?.addEventListener("click", () => {
    if (!mediaRecorder || mediaRecorder.state !== "recording") {
      return;
    }

    mediaRecorder.stop();

    clearInterval(recordingTimer);

    startRecording.disabled = false;
    stopRecording.disabled = true;

    startRecording.classList.remove("recording");
  });

  /* =======================================
     REMOVE RECORDING
  ======================================= */

  removeRecording?.addEventListener("click", () => {
    // Stop any active recording.
    if (mediaRecorder?.state === "recording") {
      mediaRecorder.stop();

      clearInterval(recordingTimer);
    }

    audioChunks = [];
    audioBlob = null;

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);

      audioUrl = null;
    }

    if (voicePlayback) {
      voicePlayback.pause();
      voicePlayback.removeAttribute("src");
      voicePlayback.load();

      voicePlayback.classList.add("hidden");
    }

    removeRecording.classList.add("hidden");

    updateRecordingStatus("No voice message recorded", false);

    startRecording.disabled = false;
    stopRecording.disabled = true;

    startRecording.classList.remove("recording");

    stopMicrophone();
  });

  /* =======================================
     RECORDING STATUS
  ======================================= */

  function updateRecordingStatus(message, isRecording) {
    if (!recordingStatus) return;

    recordingStatus.textContent = message;

    recordingStatus.classList.toggle("active", isRecording);
  }

  /* =======================================
     STOP MICROPHONE
  ======================================= */

  function stopMicrophone() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => {
        track.stop();
      });

      mediaStream = null;
    }
  }

  /* =======================================
     FORM SUBMISSION
  ======================================= */

  urgentRequestForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!selectedSituation) {
      alert("Please select an emergency situation first.");

      return;
    }

    if (!urgentRequestForm.checkValidity()) {
      urgentRequestForm.reportValidity();

      return;
    }

    const formData = new FormData(urgentRequestForm);

    const requestDetails = {
      situation: selectedSituation,

      situationTitle: situationTitles[selectedSituation],

      name: formData.get("name"),

      phone: formData.get("phone"),

      location: formData.get("location"),

      when: formData.get("when"),

      details: formData.get("details"),

      consent: document.getElementById("urgentConsent")?.checked,

      voiceMessageRecorded: Boolean(audioBlob),

      submittedAt: new Date().toISOString(),
    };

    // Prototype: Display request details in the browser console.
    // This does not transmit or save personal information.

    console.log("YAAVUM Emergency Request Prototype:", requestDetails);

    // Stop microphone if it is still active.
    if (mediaRecorder?.state === "recording") {
      mediaRecorder.stop();

      clearInterval(recordingTimer);
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Preparing request...";
    }

    setTimeout(() => {
      urgentFormPanel?.classList.add("hidden");

      contactMethods?.classList.add("hidden");

      urgentConfirmation?.classList.remove("hidden");

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Send urgent assistance request →";
      }

      urgentConfirmation?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 700);
  });

  /* =======================================
     MOBILE NAVIGATION
  ======================================= */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");

      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* =======================================
     CLEANUP
  ======================================= */

  window.addEventListener("beforeunload", () => {
    clearInterval(recordingTimer);

    stopMicrophone();

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
  });

  /* =======================================
     INITIAL SETTINGS
  ======================================= */

  emergencyOptions?.querySelectorAll(".emergency-option").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
  });

  if (stopRecording) {
    stopRecording.disabled = true;
  }
});
