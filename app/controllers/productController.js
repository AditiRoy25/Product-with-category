const Product =
require("../models/Product");

const Category =
require("../models/Category");

class ProductController {

    // =====================
    // Product List
    // =====================

    // async productList(req, res) {

    //     try {

    //         const products =
    //         await Product.find({
    //             status: true
    //         });

    //         const categories =
    //         await Category.find({
    //             status: true
    //         });

    //         const productData =
    //         products.map(product => {

    //             const category =
    //             categories.find(
    //                 cat =>
    //                 cat._id.toString() ===
    //                 product.categoryId.toString()
    //             );

    //             return {

    //                 ...product._doc,

    //                 categoryName:
    //                 category
    //                 ? category.name
    //                 : "N/A"
    //             };
    //         });

    //         res.render(
    //             "product/list",
    //             {
    //                 products:
    //                 productData
    //             }
    //         );

    //     } catch (error) {

    //         console.log(error);

    //         res.status(500).send(
    //             error.message
    //         );
    //     }
    // }

    // =====================
    // Add Product Page
    // =====================
async addProductPage(req,res){

    try{

        const categories =
        await Category.find({
            status:true
        });

        res.render(
            "admin/product/add",
            {
                user:req.session.user,
                categories
            }
        );

    }catch(error){

        res.send(error.message);

    }
}

async adminProductList(req,res){

    try{

        const products =
        await Product.find({
            status:true
        }).lean();

        const categories =
        await Category.find();

        const categoryMap = {};

        categories.forEach(category=>{

            categoryMap[
                category._id.toString()
            ] = category.name;

        });

        products.forEach(product=>{

            product.categoryName =
            categoryMap[
                product.categoryId?.toString()
            ] || "N/A";

        });

        res.render(
            "admin/product/list",
            {
                user:req.session.user,
                products
            }
        );

    }catch(error){

        res.send(error.message);

    }
}

async userProductList(req,res){

    const products =
    await Product.find({
        status:true,
        quantity:{
            $gt:0
        }
    });

    res.render(
        "user/products",
        {
            user:req.session.user,
            products
        }
    );
}
   

   async addProduct(req,res){

    try{

        const {
            name,
            categoryId,
            brand,
            price,
            quantity,
            description
        } = req.body;

        const exists =
        await Product.findOne({
            name:name.trim()
        });

        if(exists){

            const categories =
            await Category.find({
                status:true
            });

            return res.render(
                "admin/product/add",
                {
                    user:req.session.user,
                    categories,
                    error:"Product already exists"
                }
            );
        }

        const product =
        await Product.create({

            name,

            categoryId,

            brand,

            price,

            quantity,

            description,

            image:
            req.file
            ? req.file.filename
            : "",

            status:true

        });

        await Category.findByIdAndUpdate(

            categoryId,

            {
                $inc:{
                    totalProducts:1
                }
            }

        );

        console.log(
            "Product Saved:",
            product
        );

        return res.redirect(
            "/product/list"
        );

    }catch(error){

        console.log(error);

        return res.send(
            error.message
        );
    }}
    // =====================
    // Edit Product Page
    // =====================

    async editPage(req, res) {

        try {

            const product =
            await Product.findById(
                req.params.id
            );

            const categories =
            await Category.find({
                status: true
            });

            res.render(
                "admin/product/edit",
                {
                    product,
                    categories
                }
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    // =====================
    // Update Product
    // =====================

    async updateProduct(req, res) {

        try {

            const {
                name,
                brand,
                categoryId,
                quantity,
                price
            } = req.body;

            const duplicate =
            await Product.findOne({

                name: {
                    $regex:
                    `^${name}$`,
                    $options: "i"
                },

                _id: {
                    $ne:
                    req.params.id
                }

            });

            if (duplicate) {

                return res.status(400)
                .json({

                    success: false,

                    message:
                    "Product name already exists"

                });
            }

            const updateData = {

                name,

                brand,

                categoryId,

                quantity,

                price
            };

            if (req.file) {

                updateData.image =
                req.file.filename;
            }

            await Product.findByIdAndUpdate(

                req.params.id,

                updateData

            );

            res.redirect(
                "/admin/product"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

    // =====================
    // Soft Delete Product
    // =====================

    async deleteProduct(req, res) {

        try {

            await Product.findByIdAndUpdate(

                req.params.id,

                {
                    status: false
                }

            );

            res.redirect(
                "/admin/product"
            );

        } catch (error) {

            res.send(
                error.message
            );
        }
    }

}

module.exports =
new ProductController();