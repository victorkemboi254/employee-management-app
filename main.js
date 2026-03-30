// Employee Management JavaScript Interactivity Features

/**
 * Handles the "Edit" button click. Pops up an alert.
 */
function editEmployee() {
    alert("Edit Employee Details mode activated. (Placeholder)");
}

/**
 * Handles the "Delete" button click. Pops up a confirm dialog.
 */
function deleteEmployee() {
    const isConfirmed = confirm("Are you sure you want to delete?");
    if (isConfirmed) {
        alert("Employee deleted successfully! (Placeholder)");
    } else {
        alert("Deletion cancelled.");
    }
}

/**
 * Handles the "Details" button click. 
 * @param {string} name - The name of the employee to show details for.
 */
function viewDetails(name) {
    alert("Showing full employee details for: " + name + " (Placeholder)");
}

// Automatically close the New Contact form via the 'x' button by returning to the home page
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.querySelector('.close-btn');
    if(closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
});
