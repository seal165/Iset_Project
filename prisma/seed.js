import prisma from "../src/databases/dbConfig.js"
import bycrpt from "bcrypt";
import dotenv from "dotenv"

dotenv.config()

async function main() {
    try {
        const hashedPassword = await bycrpt.hash(process.env.ADMIN_PASSOWRD, 10)
        await prisma.user.create({
            data:{
                fullname: "Panglima Jendral",
                username: "Jendral",
                password: hashedPassword
            }
        })

        console.log("Berhasil membuat akun admin lab database")
    } catch(error) {
        console.error("Gagal membuat akun: ", error.message)
    } finally {
        await prisma.$disconnect();
    }
}

main()