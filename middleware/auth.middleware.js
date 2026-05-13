import jwt from "jsonwebtoken";


// AUTH MIDDLEWARE

export const protect = async (

    req,
    res,
    next

) => {

    try{

        // GET TOKEN FROM COOKIE

        const token =
            req.cookies.accessToken;


        // CHECK TOKEN

        if(!token){

            return res.status(401).json({

                message:
                    "Not Authorized"

            });

        }


        // VERIFY TOKEN

        const decoded =
            jwt.verify(

                token,

                process.env.JWT_SECRET

            );


        // ATTACH USER DATA

        req.user = decoded;


        // MOVE TO NEXT MIDDLEWARE

        next();

    }
    catch(error){

        return res.status(401).json({

            message:
                "Invalid Token"

        });

    }

};

export const authorizeRoles = (

    ...roles

) => {

    return (req, res, next) => {

        // CHECK USER ROLE

        if(

            !roles.includes(
                req.user.role
            )

        ){

            return res.status(403).json({

                message:
                    "Access Denied"

            });

        }

        next();

    };

};