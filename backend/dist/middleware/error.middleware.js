"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (err, res, next) => {
    return res.status(500).json({
        success: false,
        message: err.message || "Something went wrong",
    });
};
exports.errorHandler = errorHandler;
