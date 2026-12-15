import mongoose from "mongoose";

export default async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/KT4_Blog");
        console.log("Успешное подключение к БД");
    } catch (err) {
        console.log("Ошибка при подключении к MongoDB", err.message);
        process.exit(1);
    }
}