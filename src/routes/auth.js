import express from "express";
import authUser from "../middlewares/auth.js";
import loginUser from "../controllers/auth.js";
const router = express.Router();

router.post("/login", authUser, loginUser);

router.get("/:id", (req, res) => {
  const id = req.params.id;
  if (id > 10) {
    return res.json({
      Message: "Greater than 10",
    });
  }
  return res.status(400).json({
    Message: "Less than 10",
    number: id,
  });
});


export default router;
