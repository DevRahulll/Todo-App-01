import mongoose from "mongoose";

const todosSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "title is required"],
      maxlength: 300,
      minlength: 3,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
    },
    dueDate: {
      type: Date,
    },
    category: {
      type: String,
      trim: true,
      default: "personal",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Todo", todosSchema);
