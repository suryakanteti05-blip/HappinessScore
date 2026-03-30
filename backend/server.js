import express from "express";
import cors from "cors";
import { PythonShell } from "python-shell";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send({ status: "Node.js Express API Running" });
});

app.post("/predict", (req, res) => {
    const {
        Age,
        Gender,
        Screen,
        Sleep,
        Stress,
        Days,
        Exercise,
        Platform
    } = req.body;

    const options = {
        args: [
            Age,
            Gender,
            Screen,
            Sleep,
            Stress,
            Days,
            Exercise,
            Platform
        ]
    };

    PythonShell.run("predict.py", options)
        .then(results => {
            res.json({ happiness_index: results[0] });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ error: "Prediction failed" });
        });
});

app.listen(5000, () =>
    console.log("Server running on port 5000")
);
