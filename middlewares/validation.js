export let inputValidation =(req, res, next)=>{
    let {fullName, email, phone, country, projectType, budget, message} = req.body;

    if(!fullName || !email || !phone || !country || !projectType || !budget || !message){
        return res.status(401).json({status: "failed", message: "All Field Required"});

    }
next();

}