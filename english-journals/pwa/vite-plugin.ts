import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { Plugin } from "vite";

export function pwa(): Plugin {
  return {
    name: "english-journals:pwa",
    config: () => ({ build: { outDir: "dist-pwa" }, publicDir: false }),
    transformIndexHtml: {
      order: "post",
      handler: () => [
        { tag: "link", attrs: { rel: "manifest", href: "./manifest.webmanifest" } },
        {
          tag: "script",
          injectTo: "body",
          children: `if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js").catch(console.error);
}`,
        },
      ],
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const files = Object.keys(bundle).toSorted();
        const worker = readFileSync(new URL("./service-worker.js", import.meta.url), "utf8");
        const revision = createHash("sha256").update(worker);

        for (const fileName of files) {
          const entry = bundle[fileName];
          revision.update(fileName).update(entry.type === "chunk" ? entry.code : entry.source);
        }

        for (const fileName of ["manifest.webmanifest", "icon-192.png", "icon-512.png"]) {
          const source = readFileSync(new URL(fileName, import.meta.url));
          files.push(fileName);
          revision.update(fileName).update(source);
          this.emitFile({ type: "asset", fileName, source });
        }

        this.emitFile({
          type: "asset",
          fileName: "service-worker.js",
          source: `const revision = ${JSON.stringify(revision.digest("hex"))};\nconst files = ${JSON.stringify(files)};\n\n${worker}`,
        });
      },
    },
  };
}
