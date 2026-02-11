import { Router } from "express";
import { StudentModel } from "../models/models";
import { asyncHandler } from "../utils/asyncHandler";
import {
  studentCreateSchema,
  StudentUpdateSchema,
  deleteStudentSchema,
} from "../types/student.types";

const router = Router();

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const students = await StudentModel.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  }),
);

router.post(
  "/create",
  asyncHandler(async (req, res) => {
    const { success, data,error } = studentCreateSchema.safeParse(req.body);
    if (!success) {
      console.error(error.issues);
      res.status(400).json({
        success: false,
        error: "Invalid request schema",
      });
      return;
    }
    const student = await StudentModel.create(data);
    res.status(201).json(student);
  }),
);
router.put(
  "/update",
  asyncHandler(async (req, res) => {
    const { success, data } = StudentUpdateSchema.safeParse(req.body);
    if (!success) {
      res.status(400).json({
        success: false,
        error: "Invalid request schema",
      });
      return;
    }
    const student = await StudentModel.findOneAndUpdate(
      { _id: data.id },
      data.data,
      { returnDocument: "after" },
    );
    if (!student) {
      res.status(404).json({
        success: false,
        error: "Student Doesn't Exist",
      });
      return;
    }
    res.status(200).json(student);
  }),
);
router.delete(
  "/delete",
  asyncHandler(async (req, res) => {
    const { success, data } = deleteStudentSchema.safeParse(req.body);
    if (!success) {
      res.status(400).json({
        success: false,
        error: "Invalid request schema",
      });
      return;
    }
    const student = await StudentModel.findOneAndDelete({ _id: data.id });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(202).json({
      success: true,
      message: "Deletion Successful",
    });
  }),
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const student = await StudentModel.findOne({ _id: req.params.id });
    if (!student) {
      res.status(404).json({
        success: false,
        error: "Student not found",
      });
      return;
    }
    res.json(student);
  }),
);


export default router;