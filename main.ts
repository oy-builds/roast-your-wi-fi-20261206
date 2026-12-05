import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My Wi-Fi shows full bars and loads nothing — it's not a network, it's a con artist with an antenna, selling me full signal and delivering dial-up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
