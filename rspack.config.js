import { defineConfig } from "@rspack/cli";
import { rspack } from "@rspack/core";
import ReactRefreshPlugin from "@rspack/plugin-react-refresh";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Target output directory
const OUTPUT_DIR = "dist-rs";

export default defineConfig((env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    entry: "./src/main.tsx",
    output: {
      path: path.resolve(__dirname, OUTPUT_DIR),
      filename: "[name].[contenthash].js",
      clean: true,
      publicPath: "/",
    },
    resolve: {
      extensions: [".ts", ".tsx", ".js", ".jsx", ".json"],
      alias: {
        "/vite.svg": path.resolve(__dirname, "public/vite.svg"),
      },
    },
    module: {
      rules: [
        {
          test: /\.svg$/,
          type: "asset/resource",
        },
        {
          test: /\.css$/,
          type: "css", // Rspack has built-in CSS support
        },
        {
          test: /\.(ts|tsx)$/,
          exclude: /node_modules/,
          loader: "builtin:swc-loader",
          options: {
            jsc: {
              parser: {
                syntax: "typescript",
                tsx: true,
              },
              transform: {
                react: {
                  runtime: "automatic",
                  refresh: !isProduction,
                },
              },
            },
          },
        },
      ],
    },
    plugins: [
      new rspack.HtmlRspackPlugin({
        template: "./index.html",
      }),
      new rspack.CopyRspackPlugin({
        patterns: [{ from: "public", to: "." }],
      }),
      !isProduction && new ReactRefreshPlugin(),
    ].filter(Boolean),
    experiments: {
      css: true,
    },
  };
});
