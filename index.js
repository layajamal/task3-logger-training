import http from "http";
import fs from "fs";
import path from "path";
import _ from "lodash";
import logger from "./logger.js";

console.log("START");

const numbers = [1, 2, 3, 4];
const reversed = _.reverse([...numbers]);

console.log("Reversed:", reversed);

logger.log("Server started");
logger.log("User logged in");
logger.log("Database connected");
logger.log("Error happened");

