const RoleCheck = (...roles)=>{

    return (req,res,next)=>{

        if(!req.session.user){

            return res.redirect(
                "/auth/login"
            );
        }

        if(
            !roles.includes(
                req.session.user.role
            )
        ){

            return res.status(403)
            .send("Access Denied");
        }

        next();
    };
};

module.exports = RoleCheck;