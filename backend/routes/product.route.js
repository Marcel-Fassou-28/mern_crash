import express from "express";
import Product from "../models/product.model.js";
import mongoose from "mongoose";
import {addProduct, deleteProductById, getProductById, getProducts, updateProductById } from "../controllers/product.controller.js";

const router = express.Router();


router.get("/", getProducts);
router.post("/", addProduct);
router.delete("/:id", deleteProductById);
router.put("/:id", updateProductById)
router.get("/:id", getProductById)

export default router;