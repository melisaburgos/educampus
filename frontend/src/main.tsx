import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import EinsteinMascota from './components/EinsteinMascota'

import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
                <EinsteinMascota />
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);