// Regenerates index.html from template.html by inlining the self-hosted fonts as base64 data URIs.
// Run: node build.js
const fs = require("fs");
const path = require("path");

const dir = __dirname;
const template = fs.readFileSync(path.join(dir, "template.html"), "utf8");
const archivo = fs.readFileSync(path.join(dir, "fonts/archivo-latin.woff2")).toString("base64");
const bigShoulders = fs.readFileSync(path.join(dir, "fonts/bigshoulders-latin.woff2")).toString("base64");

const html = template
  .replace("__ARCHIVO_FONT_B64__", archivo)
  .replace("__BIGSHOULDERS_FONT_B64__", bigShoulders);

fs.writeFileSync(path.join(dir, "index.html"), html);
console.log(`index.html written (${Buffer.byteLength(html)} bytes)`);
