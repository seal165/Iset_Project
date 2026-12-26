import express from "express";
import dotenv from "dotenv";
import userRoute from "./routes/userRoute.js";
import categoryRoute from "./routes/categoryRoute.js"

dotenv.config

const app = express();
const port = process.env.PORT;
app.use(express.json());
app.use(express.urlencoded({ extended:true }));

app.use("/users",userRoute)
app.use("/category",categoryRoute)

app.get("/", (_req, res) => {
    return res.send("Haechan");
});

app.listen(port,() => {
    console.log(`server berjalan pada http://localhost:${port}`)
})