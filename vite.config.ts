import { defineConfig, loadEnv } from "vite";
import uni from "@dcloudio/vite-plugin-uni";

import Components from "@uni-helper/vite-plugin-uni-components";
import { WotResolver } from "@uni-helper/vite-plugin-uni-components/resolvers";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  return {
    plugins: [
      Components({
        resolvers: [WotResolver()],
      }),
      uni(),
    ],
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ["legacy-js-api"],
        },
      },
    },
    // 发布时删除 console 与 debugger
    build: {
      minify: "terser",
      terserOptions: {
        compress: {
          drop_console: env.VITE_BUILD_ENV === "production",
        },
      },
      sourcemap: false,
    },
    server: {
      port: 9663,
      host: "0.0.0.0",
      open: true, // 是否自动在浏览器打开
      proxy: {
        "/admin-api": {
          target: env.VITE_APP_API_URL,
          changeOrigin: true,
          secure: false,
          protocolRewrite: "https",
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
      },
    },
  };
});
