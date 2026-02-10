import { Router } from "express";
import { createField } from "./field.controller.js";

const router = Router();

router.post(
    '/create',
     createField
);

export default router;