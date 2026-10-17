import express from "express"
import userRouters from "./routes/auth.js"

const app = express();

app.use(express.json());

app.use("/user",userRouters)
app.get("/health", (req, res) => res.status(200).send("ok"));
app.post("/user", (req, res) => {

    console.log(req.body);
    if (req.body.age >= 25) {
        return res.json({
            message: "User Created",
            data: req.body

        });
    }
    res.status(400).json({
        message: "User not created",
        data: req.body
    });

});

app.listen(5000, () => {
    console.log(`Server running on http://localhost:5000`);
});