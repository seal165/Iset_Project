import prisma from "../databases/dbConfig.js"

class User {
    static async create(dataUser){
        return prisma.user.create({
            data:dataUser
        })
    }

    static async show (){
        return prisma.user.findMany({
            orderBy:{
                created_at:"asc"
            }
        })
    }

    static async findByUsername(username){
        return prisma.user.findUnique({
            where:{
                username:username
            }
        })
    }

    static async update(username, dataUser){
        return prisma.user.update({
            where:{
                username:username
            },
            data:dataUser
        })
    }

    static async delete (username){
         return prisma.user.delete({
            where:{
                username:username
            }
         })
    }
}

export default User