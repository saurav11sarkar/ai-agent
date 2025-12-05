import mongoose from "mongoose";
import app from "./app";
import config from "./config";

const port = config.port;

const main = async () => {
  try {
    await mongoose.connect(config.db_url as string);
    console.log("database is connect");
    app.listen(port, () => {
      console.log(`Server is running on port http://localhost:${port}`);
    });
  } catch (error: any) {
    console.log(error.message);
    process.exit(1);
  }
};

main();


