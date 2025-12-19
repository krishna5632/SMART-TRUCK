import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser';
 
const app = express();


const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173'
app.use(cors({
    origin: corsOrigin,
    credentials:true 
}))

//  Add this line to parse incoming JSON:
app.use(express.json());

// (Optional, if you also send form data from other parts of your app)
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser()) 


//  Add this line to parse incoming JSON:
app.use(express.json());

// (Optional, if you also send form data from other parts of your app)
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser()) 
// for middleware 

import testRouter from "./routes/test.route.js";
app.use("/api/test", testRouter);


export default app; 
 

