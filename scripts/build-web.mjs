// Copies the web app (the same files GitHub Pages serves) into www/ for the Android build.
import { mkdirSync, copyFileSync, rmSync } from "node:fs";

const files = ["index.html", "toefl-itp.json", "skd-bank.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png", "apple-touch-icon.png"];
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const f of files) copyFileSync(f, "www/" + f);
console.log("www/ ready:", files.join(", "));
