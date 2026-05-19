"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyDeleteHeader = void 0;
const verifyDeleteHeader = (err, req, res, next) => {
    const secret = req.headers["x-delete-secret"];
    if (secret !== "TEAM_SECRET_123") {
        return res.status(401).json({
            success: false,
            message: "Unauthorized delete request",
        });
    }
    next();
};
exports.verifyDeleteHeader = verifyDeleteHeader;
