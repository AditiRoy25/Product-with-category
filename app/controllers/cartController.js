const Cart =
require("../models/Cart");

const Product =
require("../models/Product");

class CartController{

async addToCart(req,res){

try{

const product =
await Product.findById(
req.params.id
);

if(!product){

return res.send(
"Product not found"
);

}

if(product.quantity <= 0){

return res.send(
"Out of stock"
);

}

const cartItem =
await Cart.findOne({

userId:
req.session.user.id,

productId:
product._id

});

if(cartItem){

cartItem.quantity += 1;

await cartItem.save();

}else{

await Cart.create({

userId:
req.session.user.id,

productId:
product._id,

quantity:1

});

}

res.redirect(
"/user/cart"
);

}catch(error){

res.send(error.message);

}

}
 async cartPage(req,res){

        try{

            const cartItems =
            await Cart.find({
                userId:req.session.user.id
            }).lean();

            for(const item of cartItems){

                const product =
                await Product.findById(
                    item.productId
                );

                if(product){

                    item.productName =
                    product.name;

                    item.price =
                    product.price;

                    item.image =
                    product.image;
                }
            }

            res.render(
                "user/cart",
                {
                    user:req.session.user,
                    cartItems
                }
            );

        }catch(error){

            res.send(error.message);
        }
    }


}
module.exports =
new CartController();