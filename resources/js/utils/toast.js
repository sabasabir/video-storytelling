import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export const showToast = (message, type = "success") => {
    let background = "#28a745";
    switch (type) {
        case "error":
            background = "#dc3545";
            break;
        case "warning":
            background = "#ffc107";
            break;
        case "info":
            background = "#17a2b8";
            break;
    }

    Toastify({
        text: message,
        duration: 3000,
        close: true,
        gravity: "top",
        position: "right",
        background,
        className: "text-white rounded",
    }).showToast();
};

export const confirmToast = (message = "Are you sure?") => {
    return new Promise((resolve) => {
        // Create a small DOM element for buttons
        const container = document.createElement("div");
        container.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">
        <span>${message}</span>
        <div style="display:flex;gap:8px;">
          <button id="toastYes" style="background:#28a745;color:white;border:none;padding:5px 12px;border-radius:5px;cursor:pointer;">Yes</button>
          <button id="toastNo" style="background:#dc3545;color:white;border:none;padding:5px 12px;border-radius:5px;cursor:pointer;">No</button>
        </div>
      </div>
    `;

        const toast = Toastify({
            node: container,
            duration: -1, // stay until user clicks
            gravity: "top",
            position: "center",
            close: false,
            stopOnFocus: true,
            backgroundColor: "#333",
        });

        toast.showToast();

        const yesBtn = container.querySelector("#toastYes");
        const noBtn = container.querySelector("#toastNo");

        yesBtn.onclick = () => {
            toast.hideToast();
            resolve(true);
        };
        noBtn.onclick = () => {
            toast.hideToast();
            resolve(false);
        };
    });
};
