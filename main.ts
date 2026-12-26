import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + fileName, "utf8");
const swappedText = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync(outputDirectory + "/" + fileName.replace(".in", ".out"), swappedText);
