import express from "express";
const router = express.Router();

router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please fill all fields"
    });
  }

  // later: save to DB or send email

  res.status(200).json({
    success: true,
    message: "Your message has been sent ✏️"
  });
});

export default router;
