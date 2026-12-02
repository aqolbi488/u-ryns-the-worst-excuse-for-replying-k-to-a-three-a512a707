import { mkdirSync, writeFileSync } from "node:fs";

const line = "I was choking on a chicken wing at Buffalo Wild Wings at 8:42pm and k was my final will and testament.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf-8");
