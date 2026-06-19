/**
 * Validates modal name input, updates the card elements,
 * and handles the smooth layout reveal transition.
 */
function processInvitationReveal() {
    const inputField = document.getElementById('nameInput');
    const guestName = inputField.value.trim();

    if (guestName === "") {
        alert("Please enter your name to view the personalized invitation.");
        return;
    }

    // Capitalize and inject user dynamic name string token into the layout slot
    document.getElementById('guestDisplaySlot').innerText = guestName.toUpperCase();

    // Smoothly animate and fade out modal layer view shell
    const modal = document.getElementById('revealModal');
    modal.style.opacity = '0';
    modal.style.transform = 'scale(0.95)';
    setTimeout(() => {
        modal.style.display = 'none';
    }, 600);
}

/**
 * Triggers native system share sheet API configurations or fallback clipboard hooks
 */
function triggerShareAction() {
    const shareData = {
        title: 'Naming Ceremony Invitation',
        text: 'You are cordially invited to attend the sacred Naming Ceremony of our beloved son. Please view the link for full invitation details.',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData)
            .then(() => console.log('Invitation shared successfully across system channel API.'))
            .catch((err) => console.log('Share action dismissed or cancelled by client context framework.', err));
    } else {
        // Fallback execution block - copy URL directly to client system clipboard
        navigator.clipboard.writeText(window.location.href)
            .then(() => {
                alert('Invitation link copied to clipboard! You can now paste and share it with your loved ones.');
            })
            .catch(err => {
                console.error('Could not copy invitation link text profile structure.', err);
            });
    }
}
