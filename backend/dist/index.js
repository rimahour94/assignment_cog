"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const task_route_1 = __importDefault(require("./routes/task.route"));
const error_middleware_1 = require("./middleware/error.middleware");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api/tasks", task_route_1.default);
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "Route not found",
    });
});
app.use(error_middleware_1.errorHandler);
exports.default = app;
