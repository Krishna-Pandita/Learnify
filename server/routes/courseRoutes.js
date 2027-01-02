import express from "express";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";

import {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    getCourseSections
} from "../controllers/courseController.js";

const router = express.Router();

// Get all published courses
router.get("/", getAllCourses);

// Get a single course
router.get("/:id", getCourseById);

// Create a course
router.post(
    "/create",
    authMiddleware,
    roleMiddleware("instructor", "admin"),
    createCourse
);

// Update a course
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor", "admin"),
    updateCourse
);

// Get all sections of a course
router.get(
    "/:courseId/sections",
    authMiddleware,
    getCourseSections
);


// Delete a course
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("instructor", "admin"),
    deleteCourse
);

export default router;
