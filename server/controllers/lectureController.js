import Lecture from "../models/lectureModel.js";
import Section from "../models/sectionModel.js";

// 1. Create Lecture
export const createLecture = async (req, res) => {
    try {
        const { title, description, videoUrl, duration, section, order, isPreview } = req.body;

        const sectionExists = await Section.findById(section);

        if (!sectionExists) {
            return res.status(404).json({
                success: false,
                message: "Section not found"
            });
        }

        const lecture = await Lecture.create({
            title,
            description,
            videoUrl,
            duration,
            section,
            order,
            isPreview
        });

        res.status(201).json({
            success: true,
            message: "Lecture created successfully",
            lecture
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Get All Lectures of a Section
export const getLecturesBySection = async (req, res) => {
    try {
        const { sectionId } = req.params;

        const lectures = await Lecture.find({ section: sectionId })
            .sort({ order: 1 });

        res.status(200).json({
            success: true,
            lectures
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get Single Lecture
export const getSingleLecture = async (req, res) => {
    try {
        const { id } = req.params;

        const lecture = await Lecture.findById(id);

        if (!lecture) {
            return res.status(404).json({
                success: false,
                message: "Lecture not found"
            });
        }

        res.status(200).json({
            success: true,
            lecture
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. Update Lecture
export const updateLecture = async (req, res) => {
    try {
        const { id } = req.params;

        const lecture = await Lecture.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!lecture) {
            return res.status(404).json({
                success: false,
                message: "Lecture not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Lecture updated successfully",
            lecture
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 5. Delete Lecture
export const deleteLecture = async (req, res) => {
    try {
        const { id } = req.params;

        const lecture = await Lecture.findByIdAndDelete(id);

        if (!lecture) {
            return res.status(404).json({
                success: false,
                message: "Lecture not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Lecture deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
