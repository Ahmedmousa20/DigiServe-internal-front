// src/app/models/exception-log.model.ts

export interface ExceptionLog {
  id: string;
  timestamp: string; // أو Date لو هتحولها
  exceptionType: string;
  message: string;
  stackTrace: string;
  innerExceptionMessage: string;
  innerExceptionType: string;
  requestPath: string;
  userId: string | null;
  source: string;
}
