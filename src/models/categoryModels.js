import prisma from "../databases/dbConfig.js"

class Category {
    static async create(dataCategory){
        return prisma.category.create({
            data:dataCategory
        })
    }

    static async show() {
        return prisma.category.findMany({
            orderBy:{
                created_at:"asc"
            }
        })
    }

    static async update(id, dataCategory) {
        return prisma.category.update({
            where:{
                id:id
            },
            data:dataCategory
        })
    }

    static async delete (id){
        return prisma.category.delete({
            where:{
                id:id
            }
        })
    }
}

export default Category