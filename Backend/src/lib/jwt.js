import jwt from 'jsonwebtoken';

export const generateToken = (userId, res) =>{ 

    const token=jwt.sign({userId}, process.env.JWT_SECRET,{
        expiresIn: '10d' // Token will expire in 30 days
    })

    res.cookie("jwt",token,{
        maxAge: 10 * 24 * 60 * 60 * 1000,     // 10 days in milliseconds
        httpOnly: true,    // Prevents client-side JavaScript from accessing the cookie to prevent XSS attacks
        sameSite: "strict",
        secure: process.env.NODE_ENV!=="development"    //this uses secure cookies in production 

    });

    return token ;
}