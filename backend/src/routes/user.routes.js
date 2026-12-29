import Router from 'express';
import {registerUser, getUsers} from '../controllers/user.controller.js';
import {protect} from '../middleware/auth.middleware.js';
import {authorize} from '../middleware/authorize.middleware.js';

const router = Router();

router.post("/register", registerUser);
router.get("/", getUsers);

router.get("/admin", protect, authorize("admin"), (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome, admin!"
    });
});

export default router;