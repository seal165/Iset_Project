import prisma from "../databases/dbConfig.js"

class User {
    static async create(dataUser){
        return prisma.user.create({
            data:dataUser
        })
    }

    static async findByUsername(username){
        return prisma.user.findUnique({
            where:{
                username:username
            }
        })
    }
    
    static async show (id){
        return prisma.user.findUnique({
            where:{
                id:id
            }
        })
    }

    static async update(id, dataUser){
        return prisma.user.update({
            where:{
                id:id
            },
            data:dataUser,
            omit:{
                password:true
            }
        })
    }
}

export default User