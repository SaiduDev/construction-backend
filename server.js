import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import router from "./routes/contact.js";
import { logger } from "./middlewares/logger.js";
import { errorHandling } from "./middlewares/errorHandling.js";

dotenv.config();
const app = express();

app.use(cors({origin: "https://build-guardsl.vercel.app"}));
app.use(express.json());
app.use(logger);

try {
    app.use("/construction", router);
  app.use(errorHandling);


    app.listen(process.env.Port, ()=>{
        console.log("server running on port 5000");
    })
    
} catch (error) {
    
}
