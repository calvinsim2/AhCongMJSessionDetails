// Each "open" button names its modal in data-modal-id, so new modals need no extra code here.
document.querySelectorAll(".modal-open").forEach((openButton) => {
    const modal = document.getElementById(openButton.dataset.modalId);
    const closeButton = modal.querySelector(".modal-close");

    // showModal() (unlike show()) makes everything behind the dialog unclickable.
    openButton.addEventListener("click", () => modal.showModal());
    closeButton.addEventListener("click", () => modal.close());

    // Fallback for browsers without closedby="none": stop Esc from closing the modal.
    modal.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
        }
    });
});

// Keep the footer year up to date automatically.
document.getElementById("current-year").textContent = new Date().getFullYear();
