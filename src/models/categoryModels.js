// import { Prisma } from "@prisma/client";

// // class category {
// //     static async create(dataCategory){
// //         return prisma.category.create({
// //             data:dataCategory
// //         })
// //     }

// //     static async show() {
// //         return prisma.category.findMany({
// //             orderBy:{
// //                 created_at:"asc"
// //             }
// //         })
// //     }

// //     static async showName (name){
// //         return prisma.category.findUnique({
// //             where:{
// //                 where:{
// //                     name:name
// //                 }
// //             }
// //         })
// //     }

// //     static async update(name, dataCategory){
// //         return prisma.category.update({
// //             where:{
// //                 name:name
// //             },
// //             data:dataCategory
// //         })
// //     }

// //     static async delete (name){
// //         return prisma.category.delete({
// //             where:{
// //                 name:name
// //             }
// //         })
// //     }
// // }

// export default category