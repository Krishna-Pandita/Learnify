import Course from "../models/courseModel.js";
import Section from "../models/sectionModel.js";

// 1. CREATE COURSE
export const createCourse = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            level,
            price,
            thumbnail
        } = req.body;

        const course = await Course.create({
            title,
            description,
            category,
            level,
            price,
            thumbnail,
            instructor: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Course created successfully",
            course
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. GET ALL COURSES
export const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find({
            isPublished: true
        }).populate("instructor", "name email");

        return res.status(200).json({
            success: true,
            courses
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. GET SINGLE COURSE
export const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(
            req.params.id
        ).populate("instructor", "name email");

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        return res.status(200).json({
            success: true,
            course
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. UPDATE COURSE
export const updateCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        // Only the course instructor or admin can update it
        if (
            course.instructor.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot update this course"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "level",
            "price",
            "thumbnail",
            "isPublished"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                course[field] = req.body[field];
            }
        });

        await course.save();

        return res.status(200).json({
            success: true,
            message: "Course updated successfully",
            course
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 5. DELETE COURSE
export const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        // Only the course instructor or admin can delete it
        if (
            course.instructor.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot delete this course"
            });
        }

        await course.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Course deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



// 6. GET ALL SECTIONS OF A COURSE
export const getCourseSections = async (req, res) => {
    try {
        const { courseId } = req.params;

        // Find course
        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        // Check whether logged-in user owns the course
        const isOwner =
            course.instructor.toString() === req.user.id;

        // Check whether logged-in user is admin
        const isAdmin = req.user.role === "admin";

        // Unpublished courses are accessible only to owner or admin
        if (!course.isPublished && !isOwner && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to access this course"
            });
        }

        // Fetch all sections of this course
        const sections = await Section.find({
            course: courseId
        }).sort({ order: 1 });

        return res.status(200).json({
            success: true,
            sections
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};