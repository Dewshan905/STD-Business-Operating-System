const bcrypt = require("bcrypt");

async function run() {
    const hash = await bcrypt.hash("ChangeMe#2026", 12);
    console.log(hash);
}

run();