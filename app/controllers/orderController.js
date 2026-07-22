const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Order = require("../models/Order");

class OrderController{

    async checkout(req,res){

        try{

            const cartItems =
            await Cart.find({

                userId:
                req.session.user.id

            });

            if(cartItems.length === 0){

                return res.send(
                    "Cart Empty"
                );
            }

            let products = [];

            let totalAmount = 0;

            for(const item of cartItems){

                const product =
                await Product.findById(
                    item.productId
                );

                if(!product){
                    continue;
                }

                products.push({

                    productId:
                    product._id,

                    productName:
                    product.name,

                    price:
                    product.price,

                    quantity:
                    item.quantity

                });

                totalAmount +=
                product.price *
                item.quantity;

                await Product.findByIdAndUpdate(

                    product._id,

                    {
                        $inc:{
                            quantity:
                            -item.quantity
                        }
                    }

                );
            }

            await Order.create({

                userId:
                req.session.user.id,

                products,

                totalAmount,

                status:"PLACED"

            });

            await Cart.deleteMany({

                userId:
                req.session.user.id

            });

            res.redirect(
                "/user/orders"
            );

        }catch(error){

            res.send(
                error.message
            );
        }
    }

    async myOrders(req,res){

        try{

            const orders =
            await Order.find({

                userId:
                req.session.user.id

            });

            res.render(

                "user/orders",

                {
                    user:req.session.user,
                    orders
                }

            );

        }catch(error){

            res.send(
                error.message
            );
        }
    }


    async adminOrderList(req,res){

    try{

        const orders =
        await Order.find()
        .populate(
            "userId",
            "name email"
        );

        res.render(
            "admin/order/list",
            {
                user:req.session.user,
                orders
            }
        );

    }catch(error){

        res.send(
            error.message
        );
    }
}
}

module.exports =
new OrderController();