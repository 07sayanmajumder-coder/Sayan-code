
const express = require("express");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());

// Connect frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Generate table using C
app.post("/generate", (req, res) => {
    const { number, start, end } = req.body;

    if (
        !Number.isInteger(number) ||
        !Number.isInteger(start) ||
        !Number.isInteger(end)
    ) {
        return res.status(400).json({ error: "Enter valid whole numbers." });
    }

    if (start > end || end - start > 99) {
        return res.status(400).json({
            error: "Invalid multiplier range. Maximum 100 results allowed."
        });
    }

    const cProgram = path.join(__dirname, "main.exe");
    const cProcess = spawn(cProgram);

    let output = "";
    let errorOutput = "";

    cProcess.stdout.on("data", data => output += data.toString());
    cProcess.stderr.on("data", data => errorOutput += data.toString());

    cProcess.on("error", () => {
        res.status(500).json({
            error: "C program not found. Compile main.c first."
        });
    });

    cProcess.on("close", code => {
        if (code !== 0) {
            return res.status(400).json({
                error: errorOutput || output || "C program failed."
            });
        }

        res.json({ success: true, result: output });
    });

    cProcess.stdin.write(`${number} ${start} ${end}\n`);
    cProcess.stdin.end();
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
