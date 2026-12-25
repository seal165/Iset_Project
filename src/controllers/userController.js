import User from "../models/UserModels.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config()
export const login = async (req, res) => {
    const {username, password} = req.body
    try {
        const user = await User.findByUsername(username);
        const isValid = await bcrypt.compare(password, user.password);
        if (!user || !isValid) return res.status(401).json ({
            "status":"failed",
            "message":"username atau pasword salah"
        })

        const token = jwt.sign (
            { id: user.id, username: user.username },
            process.env.INITOKEN,
            { expiresIn: "1h" }
        )

        return res.status(200).json ({
            "status":"success",
            "message":"Login berhasil",
            "data":{
                "id":user.id,
                "fullname":user.fullname,
                "username":user.username,
                "access_token":token
            }
        })
    } catch(error) {
        console.error("Login error", error)
        return res.status(500).json ({
            "status":"failed",
            "message":"Internal server error"
        })
    }
}

export const showUser = async (req, res) => {
    try {
        const {id} = req.user //mengambil properti id dari req user, req user itu dari token jwt
        const showedUser = await User.show(id)
        if (!showedUser) {
            return res.statu(404).json ({
                "status":"failed",
                "message":"user not found"
            })
        }
        return res.status(200).json({
            "status":"success",
            "message":"Berhasil menampilkan data User",
            "data":{
                "id":showedUser.id,
                "fullname":showedUser.fullname,
                "username":showedUser.username
            }
        })
    } catch(error) {
        console.error("Tidak berhasil menampilkan seluruh data User", error)
        return res.status(500).json({
            "status":"failed",
            "message":"Internal server error"
        })
    }
}

// export const findByUsername = async (req, res) => {
//     try {
//         const {Username} = req.params
//         const findedByUsername = await User.findByUsername(Username)
//         if (!findedByUsername) {
//             return res.status(404).json({
//                 "status":"failed",
//                 "message":"Data Username tidak ditemukan"
//             })
//         }
//         return res.status(200).json({
//             "status":"success",
//             "message":"Data Username ditemukan",
//             data:findedByUsername
//         })
//     } catch(error) {
//         console.error("Tidak berhasil menampilkan data User berdasarkan Username", error)
//         return res.status(500).json({
//             "status":"failed",
//             "message":"Internal server error"
//         })
//     }
// }

// export const updateUser = async (req, res) => {
//     try {
//         const {Username} = req.params
//         const {fullname} = req.body
//         const dataToUpdate = {fullname}
//         const updatedUser = await User.update(Username, dataToUpdate)
//         if (!updatedUser) {
//             return res.status(404).json ({
//                 "status":"failed",
//                 "messaage":"Data Username tidak ditemukan"
//             })
//         }
//         return res.status(200).json ({
//             "status":"success",
//             "message":"Fullname User berhasil diperbarui",
//             updatedUser
//         })
//     } catch(error) {
//         console.error("Tidak berhasil memperbarui fullnname", error)
//         return res.status(500).json ({
//             "status":"failed",
//             "message":"Internal server error"
//         })
//     }
// }

// export const deleteUser = async (req, res) => {
//     try {
//         const {Username} = req.params
//         const deletedUser = await User.delete(Username)
//         if (!deletedUser) {
//             return res.status(404).json ({
//                 "status":"failed",
//                 "message":"Data Username tidak ditemukan"
//             })
//         }
//         return res.status(200).json ({
//             "status":"success",
//             "message":"Data User berhasil dihapus",
//             deletedUser
//         })
//     } catch(error) {
//         console.error("Data User tidak berhasil dihapus", error)
//         return res.status(500).json ({
//             "status":"failed",
//             "message":"Internal server error"
//         })
//     }
// }