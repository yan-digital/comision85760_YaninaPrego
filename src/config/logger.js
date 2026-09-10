import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";
import { envConfig } from "./env.js";

const customLevels = {
  levels: {
    fatal: 0,
    error: 1,
    warning: 2,
    info: 3,
    http: 4,
    debug: 5,
  },
};
winston.addColors({
  fatal: "red",
  error: "red",
  warning: "yellow",
  info: "green",
  http: "cyan",
  debug: "blue",
});

const transports = [
  new DailyRotateFile({
    filename: "logs/error-%DATE%.log",
    datePattern: "YYYY-MM-DD",
    level: "error",
    maxFiles: "7d",
  }),
];

if (!envConfig.isProd) {
  transports.push(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp(),
        winston.format.printf(
          ({ timestamp, level, message, stack, ...meta }) => {
            const details = Object.keys(meta).length
              ? ` ${JSON.stringify(meta)}`
              : "";
            return `${timestamp}[${level}]${stack || message}${details}`;
          },
        ),
      ),
    }),
  );
}

const logger = winston.createLogger({
  levels: customLevels.levels,
  level: envConfig.isProd ? "info" : "debug",

  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
      const details = Object.keys(meta).length
        ? ` ${JSON.stringify(meta)}`
        : "";

      return `${timestamp} [${level}] ${stack || message}${details}`;
    }),
  ),

  transports,
});

export default logger;
