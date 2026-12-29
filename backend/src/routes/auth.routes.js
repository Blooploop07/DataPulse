import express from "express";
import {loginUser} from "../controllers/auth.controller.js";
import {protect} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/login', loginUser);

// protected route test
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication successful",
        user: req.user
    });
});
export default router;