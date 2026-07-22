require("dotenv").config();
const app=require("./app")
const connectDb=require("./app/config/db");

const logger = require("./app/utils/logger");

connectDb()


const PORT=process.env.PORT ||5001

app.listen(PORT,()=>{
    logger.info(`Server running on port ${PORT}`);
})
