const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Expense Tracker Backend Running");
});

app.get("/expenses", (req, res) => {
    db.query("SELECT * FROM expenses", (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(result);
    });
});
app.post("/expenses", (req, res) => {
    const { title, amount, category } = req.body;

    const sql =
        "INSERT INTO expenses(title, amount, category) VALUES (?, ?, ?)";

    db.query(sql, [title, amount, category], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Expense Added Successfully"
        });
    });
});
app.put("/expenses/:id", (req, res) => {
    const { title, amount, category } = req.body;
    const { id } = req.params;

    const sql =
        "UPDATE expenses SET title=?, amount=?, category=? WHERE id=?";

    db.query(
        sql,
        [title, amount, category, id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Expense Updated Successfully"
            });
        }
    );
});
app.delete("/expenses/:id", (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM expenses WHERE id=?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Expense Deleted Successfully"
            });
        }
    );
});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});