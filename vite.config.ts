import { resolve } from "path";
import react from "@vitejs/plugin-react";

export default {
    plugins: [
        react()
    ],
    root: resolve("./static"),
    base: "/static/",
    resolve: {
        extensions: [".js", ".jsx", ".ts", ".tsx", ".json"],
        alias: {
            "@": resolve("./static/"),
            "/static": resolve("./static"),
        },
    },
    server: {
        host: "localhost",
        port: 3000,
        open: false,
        watch: {
            usePolling: true,
            disableGlobbing: false,
        },
        origin: "http://localhost:3000",
    },
    build: {
        outDir: resolve("./static/dist"),
        assetsDir: "",
        manifest: "manifest.json",
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: resolve("./static/main.tsx"),
            },
            output: {
                chunkFileNames: undefined,
            },
        },
    },
};