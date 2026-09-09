import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";

type RequestPart = "body" | "params" | "query";

export const validate = (
  schema: ZodType,
  requestPart: RequestPart = "body",
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[requestPart]);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten().fieldErrors,
      });
    }

    req[requestPart] = result.data;

    next();
  };
};
