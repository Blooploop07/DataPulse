export const  authorize = (...allowedRoles) => {
    return (req, res, next) => {
        // Check if the user's role is included in the allowed roles
        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({
                success: false,
                message: "Access denied: insufficient permissions"
            });
        }
        next();
    };
};