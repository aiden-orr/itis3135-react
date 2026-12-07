import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    base: "./",

    plugins: [
        react(),
        {
            name: "accumulus-last",
            transformIndexHtml: {
                order: "post",
                handler(html) {
                    const script = /<script\b[^>]*src="https:\/\/lint\.page\/kit\/4d0fe3\.js"[^>]*><\/script>/;

                    const match = html.match(script);

                    if (match) {
                        html = html.replace(match[0], "");
                        html = html.replace(
                            "</head>",
                            `${match[0]}\n</head>`
                        );
                    }

                    return html;
                }
            }
        }
    ],

    build: {
        rollupOptions: {
            output: {
                entryFileNames: "scripts/[name].js",
                chunkFileNames: "scripts/[name]-[hash].js",
                assetFileNames: (assetInfo) => {
                    if (assetInfo.name?.endsWith(".css")) {
                        return "styles/default.css";
                    }

                    return "assets/[name]-[hash][extname]";
                }
            }
        }
    }
});