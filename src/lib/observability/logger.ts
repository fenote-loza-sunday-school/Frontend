/**
 * Tiny structured logger. debug/info are silent in production; warn/error always
 * print and errors are forwarded to the error reporter (if one is configured).
 */
import { reportError } from "./error-reporter";

type Level = "debug" | "info" | "warn" | "error";
type Context = Record<string, unknown>;

const isProduction = process.env.NODE_ENV === "production";
const isTest = process.env.NODE_ENV === "test";

function emit(level: Level, event: string, context?: Context) {
  if (isTest && level !== "error") return;
  if (isProduction && (level === "debug" || level === "info")) return;
  const line = { level, event, time: new Date().toISOString(), ...context };
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const logger = {
  debug: (event: string, context?: Context) => emit("debug", event, context),
  info: (event: string, context?: Context) => emit("info", event, context),
  warn: (event: string, context?: Context) => emit("warn", event, context),
  error: (event: string, context?: Context) => {
    emit("error", event, context);
    reportError(context?.cause ?? new Error(event), { event, ...context });
  },
};
