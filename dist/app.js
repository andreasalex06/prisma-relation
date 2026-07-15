import express from "express";
import userRouter from "./routes/user.route.js";
import productRouter from "./routes/product.route.js";
const app = express();
app.use(express.json());
app.get("/", (_req, res) => {
    res.json({
        message: "Inventory API is running",
    });
});
app.use("/users", userRouter);
app.use("/products", productRouter);
export default app;
//# sourceMappingURL=app.js.map