const express = require("express");

const app = express();

const PORT = 3000;


app.use(express.json());

app.post("/user", (req, res) => {

    console.log(req.body);
    if (req.body.age >= 25) {
        res.json({
            message: "User Created",
            data: req.body

        });
    }
    res.status(400).json({
        message: "User not created",
        data: req.body
    });

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});