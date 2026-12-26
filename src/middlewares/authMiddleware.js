import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config()

export const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || authHeader.startsWith("Barer ")) {
            return res.status(401).json ({
                "status":"failed",
                "message":"Token not found or incorrest format"
            })
        }

        const Token = authHeader.split(" ")[1]
        const decoded = jwt.verify(Token, process.env.INITOKEN)
        req.user=decoded
        next()

    } catch(error) {
        console.error("Authentication error: ", error)
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json ({
                "status":"failed",
                "message":"Invalid token"
            })
        }
        if (error.name === "TokenExpiredError") {
            return res.status(401).json ({
                "status":"failed",
                "message":"Token has expired"
            })
        }
        return res.status(500).json ({
            "status":"failed",
            "message":"Internal server error"
        })
    }
}
