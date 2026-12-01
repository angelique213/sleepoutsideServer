import { Router } from "express";
import multer from "multer";
import authorize from "../middleware/authorize.middleware.mts";
import { sanitize, validator } from "../services/utils.mts";
import { CheckoutSchema } from "../models/schemas.mts";
import orderService from "../services/order.service.mts";
import type { Checkout } from "../models/types.mts";

const router: Router = Router();
const parseForm = multer();

router.post("/", authorize, parseForm.none(), async (req, res, next) => {
  try {
    const body = sanitize(req.body);
    validator(CheckoutSchema, body);
    const checkout = body as Checkout;
    await orderService.createOrder(checkout);
    res.status(200).json();
  } catch (error) {
    next(error);
  }
});

export default router;
