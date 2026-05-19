import { NextFunction, Response, Request } from "express";

export const verifyDeleteHeader = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const secret = req.headers["x-delete-secret"];

  if (secret !== "TEAM_SECRET_123") {
    return res.status(400).json({
      success: false,
      message: "Unauthorized delete request",
    });
  }
  next();
};
