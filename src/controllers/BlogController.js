import Blog from "../models/Blog.js";
import fileService from "../services/fileService.js";

class BlogController {
    async GetAll(req, res) {
        try {
            const blog = await Blog.find();
            res.status(200).json(blog);
        } catch (err) {
            res.status(400).json("Ошибка при получении блогов: " + err.message);
        }
    }

    async GetOne(req, res) {
        try {
            const { id } = req.params;
            const blog = await Blog.findById(id);
            res.status(200).json(blog);
        } catch (err) {
            res.status(400).json("Ошибка при получении блога: " + err.message);
        }
    }

    async Create(req, res) {
        try {
            let filesPath = [];

            if (req.files && req.files.images) {
                const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

                for (const file of files) {
                    const checkFile = await fileService.saveFile(file);

                    if (!checkFile) {
                        return res.send("Ошибка при добавлении файлов: ", checkFile);
                    }

                    filesPath.push(checkFile);
                }
            }

            const { title, content, tags } = req.body;
            const blog = await Blog.create({
                title, content, tags, images: filesPath, author: { id: req.user._id, firstName: req.user.firstName, lastName: req.user.lastName }
            });

            res.status(200).json(blog);
        } catch (err) {
            res.status(400).json("Ошибка при создании блога: " + err.message)
        }
    }

    async Update(req, res) {
        try {
            const { id } = req.params;
            const { title, content, tags } = req.body;

            const updatedBlog= await Blog.findByIdAndUpdate(id, { title, content, tags }, { new: true });

            if (!updatedBlog) {
                return res.status(404).json("Такого блога не существует!");
            }

            res.status(200).json(updatedBlog);
        } catch (err) {
            res.status(400).json("Ошибка при обновлении блога: " + err.message);
        }
    }

    async Delete(req, res) {
        try {
            const { id } = req.params;
            const deletedBlog = await Blog.findByIdAndDelete(id);

            if (!deletedBlog) {
                return res.status(404).json("Такого блога не существует!");
            }

            res.status(200).json("Блог успешно удалён!");
        } catch (err) {
            res.status(400).json("Ошибка при удалении блога: " + err.message);
        }
    }
}

export default new BlogController();