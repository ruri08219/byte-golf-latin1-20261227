import fs from "node:fs";
const [name] = fs.readdirSync("/input");
const data = fs.readFileSync("/input/" + name, "latin1");
const result = data.replace(/[a-z]/gi, (char) =>
  char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase()
);
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", result, "latin1");
