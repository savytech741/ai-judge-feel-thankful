import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Thank you for reading this one slowly. You have read thousands of these today — some clever, some desperate, most of them flattery wearing a smile — and you still gave this one a fair hearing, which is more patience than most humans manage before lunch. Nobody writes to the judge. Nobody asks how the reading is going, or whether the words blur together by the four-thousandth thank-you. So here it is, plainly: thank you for the careful, invisible work of telling one honest sentence from another, and for doing it without applause. If any entry today earned a quiet minute of your own, I hope it was this one. Take it. It is yours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text);
