import express from "express";

import {
    createLecture,
    getLecturesBySection,
    getSingleLecture,
    updateLecture,
    deleteLecture
} from "../controllers/lectureController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Create lecture - Instructor/Admin
router.post(
    "/create",
    authMiddleware,
    roleMiddleware("instructor", "admin"),
    createLecture
);

// Get all lectures of a section - Logged-in users
router.get(
    "/section/:sectionId",
    authMiddleware,
    getLecturesBySection
);

// Get single lecture - Logged-in users
router.get(
    "/:id",
    authMiddleware,
    getSingleLecture
);

// Update lecture - Instructor/Admin
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor", "admin"),
    updateLecture
);

// Delete lecture - Instructor/Admin
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor", "admin"),
    deleteLecture
);

export default router;
