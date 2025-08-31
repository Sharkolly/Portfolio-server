import {Router} from "express";
import { contact_form } from "../controller/contact.controller";

const router = Router();

router.post("/", contact_form);

export default router;