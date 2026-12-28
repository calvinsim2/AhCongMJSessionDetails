const specialHandsModal = document.getElementById("special-hands-modal");
const openSpecialHandsButton = document.getElementById("open-special-hands");
const closeSpecialHandsButton = document.getElementById("close-special-hands");

// showModal() (unlike show()) makes everything behind the dialog unclickable.
openSpecialHandsButton.addEventListener("click", () => specialHandsModal.showModal());
closeSpecialHandsButton.addEventListener("click", () => specialHandsModal.close());

// Fallback for browsers without closedby="none": stop Esc from closing the modal.
specialHandsModal.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
    }
});
