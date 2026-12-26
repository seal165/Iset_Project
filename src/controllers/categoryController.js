import Category from "../models/categoryModels.js";

export const addCategory = async (req, res) => {
    try {
        const { user_id, name } = req.body
        const addedCategory = await Category.create({
            user_id, name
        })
        return res.status(201).json({
            "status":"success",
            "message":"Berhasil menambahkan category",
            addedCategory
        })
    } catch(error) {
        console.error("Tidak berhasil menambahkan category", error)
        return res.status(500).json({
            "status":"failed",
            "message":"Internal server error"
        })
    }
}

export const showCategory = async (req, res) => {
    try {
        const showedCategory = await Category.show()
        return res.status(200).json({
            "status":"success",
            "message":"Berhasil menampilkan data category",
            showedCategory:showedCategory || []
        })
    } catch(error) {
        console.error("Tidak berhasil menampilkan category", error)
        return res.status(500).json({
            "status":"failed",
            "message":"Inernal server error"
        })
    }
}

export const updateCategory = async (req, res) => {
    try {
        const {id} = req.params
        const {name} = req.body
        const dataToUpdate = {name}
        const updatedCategory = await Category.update(id, dataToUpdate)
        if (!updatedCategory) {
            return res.status(404).json ({
                "status":"failed",
                "messaage":"Data category tidak ditemukan"
            })
        }
        return res.status(200).json ({
            "status":"success",
            "message":"Nama data category berhasil diperbarui",
            updatedCategory
        })
    } catch(error) {
        console.error("Tidak berhasil memperbarui category", error)
        return res.status(500).json ({
            "status":"failed",
            "message":"Internal server error"
        })
    }
}

export const deleteCategory = async (req, res) => {
    try {
        const {id} = req.params
        const deletedCategory = await Category.delete(id)
        if (!deletedCategory) {
            return res.status(404).json({
                "status":"failed",
                "message":"Category tidak ditemukan"
            })
        }
        return res.status(200).json({
            "status":"success",
            "message":"Category berhasil dihapus",
            deletedCategory
        })
    } catch(error) {
        console.error("Data tidak berhasil dihapus", error)
        return res.status(500).json({
            "message":"failed",
            "message":"Internal server error"
        })
    }
}