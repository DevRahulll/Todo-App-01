import "dotenv/config";
import app from "./src/app.js";
import connToDB from "./src/config/db.js";

const PORT = process.env.PORT || 3001;

async function init() {
  try {
    await connToDB(process.env.MONGO_URI);

    app.listen(PORT, () => {
      console.log(
        `server is running at http://localhost:${PORT} in ${process.env.NODE_ENV} mode`,
      );
    });
  } catch (error) {
    console.error("Server is not ready", error.message);
  }
}

init();
