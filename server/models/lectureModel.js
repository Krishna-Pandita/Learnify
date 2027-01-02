import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        videoUrl: {
            type: String,
            required: true
        },

        duration: {
            type: Number,
            default: 0
        },

        section: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Section",
            required: true
        },

        order: {
            type: Number,
            required: true
        },

        isPreview: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

const Lecture = mongoose.model("Lecture", lectureSchema);

export default Lecture;
