 import EventEmitter from "events";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class Logger extends EventEmitter {
  log(message) {
    this.emit("log", message);
  }
}

const logger = new Logger();

logger.on("log", (message) => {
  const filePath = path.join(__dirname, "app.log");

  const logMessage = `${new Date().toISOString()} - ${message}\n`;

  console.log("Writing:", logMessage);

  fs.appendFileSync(filePath, logMessage);
});

export default logger;




