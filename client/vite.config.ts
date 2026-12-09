import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// vite configuration with backend proxy
export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        proxy: {
            "/api": {
                // allow docker compose dev service override
                target:
                    process.env.VITE_PROXY_TARGET || "http://localhost:5000",
                changeOrigin: true,
            },
        },
    },
});
