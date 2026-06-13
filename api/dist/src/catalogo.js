"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProducts = void 0;
const connection_1 = __importDefault(require("./database/connection"));
const getProducts = async (req, res) => {
    try {
        const connection = await connection_1.default.getConnection();
        const [rows] = await connection.query('SELECT * FROM products');
        connection.release();
        res.json({
            success: true,
            data: rows,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching products',
            error: error instanceof Error ? error.message : 'Unknown error',
        });
    }
};
exports.getProducts = getProducts;
//# sourceMappingURL=catalogo.js.map