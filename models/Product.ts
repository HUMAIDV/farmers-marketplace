import mongoose, { Schema, model, models } from "mongoose";

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 1 },
    quantity: { type: Number, required: true, min: 1 },
    category: {
      type: String,
      required: true,
      enum: ["fruits", "vegetables", "dairy", "grains", "other"],
    },
    farmerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

const Product = models.Product || model("Product", productSchema);

export default Product;