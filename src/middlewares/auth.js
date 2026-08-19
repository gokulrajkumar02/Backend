
const authUser = (req,res,next) => {

    const isLogged=true
    if(!isLogged){
        return res.status(400).json({
            message : "Please login"
        })
    }
    next()

}

export default authUser