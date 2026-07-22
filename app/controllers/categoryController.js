const Category = require("../models/Category");

class CategoryController {

    async addCategoryPage(req,res){

        res.render(
            "admin/category/add",
            {
                user:req.session.user
            }
        );
    }

    async addCategory(req,res){

        try{

            const { name } = req.body;

            const exists =
            await Category.findOne({
                name:name.trim()
            });

            if(exists){

                return res.render(
                    "admin/category/add",
                    {
                        user:req.session.user,
                        error:"Category already exists"
                    }
                );
            }

            await Category.create({

                name,

                image:req.file
                ? req.file.filename
                : "",

                totalProducts:0,

                status:true

            });

            res.redirect(
                "/admin/category/list"
            );

        }catch(error){

            res.send(error.message);
        }
    }

    async categoryList(req,res){

        try{

            const categories =
            await Category.find({
                status:true
            });

            res.render(
                "admin/category/list",
                {
                    user:req.session.user,
                    categories
                }
            );

        }catch(error){

            res.send(error.message);
        }
    }

    async viewCategory(req,res){

        try{

            const category =
            await Category.findById(
                req.params.id
            );

            res.render(
                "admin/category/view",
                {
                    user:req.session.user,
                    category
                }
            );

        }catch(error){

            res.send(error.message);
        }
    }

    async editCategory(req,res){

        try{

            const category =
            await Category.findById(
                req.params.id
            );

            res.render(
                "admin/category/edit",
                {
                    user:req.session.user,
                    category
                }
            );

        }catch(error){

            res.send(error.message);
        }
    }

    async updateCategory(req,res){

        try{

            const category =
            await Category.findById(
                req.params.id
            );

            category.name =
            req.body.name;

            if(req.file){

                category.image =
                req.file.filename;
            }

            await category.save();

            res.redirect(
                "/admin/category/list"
            );

        }catch(error){

            res.send(error.message);
        }
    }

    async deleteCategory(req,res){

        try{

            await Category.findByIdAndUpdate(

                req.params.id,

                {
                    status:false
                }

            );

            res.redirect(
                "/admin/category/list"
            );

        }catch(error){

            res.send(error.message);
        }
    }
}

module.exports =
new CategoryController();