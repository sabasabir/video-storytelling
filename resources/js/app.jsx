import React from "react";
import ReactDOM from "react-dom/client";
import App from "./Components/App";
import "bootstrap/dist/css/bootstrap.min.css"; 
import "bootstrap/dist/js/bootstrap.bundle.min.js"; 
import { AuthProvider } from "./Context/AuthContext";

// ✅ CSS Imports
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "select2/dist/css/select2.min.css";
import "toastify-js/src/toastify.css";
import "plyr/dist/plyr.css";
import "../css/style.css";

// ✅ JS Imports (for icons, bootstrap, plyr, etc.)
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "feather-icons/dist/feather.min.js";
import "toastify-js";
import "plyr";
import "@fortawesome/fontawesome-free/js/all.min.js";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
         <AuthProvider>
            <App />
        </AuthProvider>
    </React.StrictMode>
);
