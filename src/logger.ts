import winston, { format } from "winston";
import "winston-mongodb";
import * as Sentry from "@sentry/node";
import Transport from "winston-transport";

// Initialize Sentry
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  sendDefaultPii: true,
});

// Custom Sentry Transport
class SentryTransport extends Transport {
  log(info: any, callback: () => void) {
    setImmediate(() => {
      this.emit("logged", info);
    });

    // Send error logs to Sentry
    if (info.level === "error") {
      Sentry.captureException(info.message);
    } else {
      Sentry.captureMessage(info.message, info.level);
    }

    callback();
  }
}

const logger = winston.createLogger({
  level: "info",
  format: format.combine(format.timestamp(), format.json()),
  transports: [
    new winston.transports.Console(),
    new winston.transports.MongoDB({
      db: process.env.MONGO_URI || "",
      collection: "log_entries",
      level: "info",
      options: { useUnifiedTopology: true },
    }),
    new SentryTransport({
      level: "info",
    }),
  ],
});

export default logger;
