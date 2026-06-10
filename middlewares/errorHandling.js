export let errorHandling = (err, req, res, next)=>{

      res.status(404).json(err.message);
    console.log(err.message)
  
next()
}