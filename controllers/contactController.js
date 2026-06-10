import pool from "../databaseConfiguration.js";

export let receiveMessage = async (req, res) =>{
    let {fullName, email, phone, country, projectType, budget, message} = req.body;

try {
    let result = await pool.query("INSERT INTO contact_message (fullName, email, phone, country, projectType, budget, message)  VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *", [fullName, email, phone, country, projectType, budget, message])
    res.status(201).json({status: "Success", results: result.rows[0], message: "Message sent Successfully"});

} catch (error) {
    res.status(500).json({status: "failed", message: error.message})
    console.log(error.message)
}
}


export let allMessages = async (req, res) => {
    try {
        let result = await pool.query("SELECT * FROM contact_message");
        res.status(201).json(result.rows);
    } catch (error) {
        res.status(500).json(error.message);
        console.log(error.message);
    }
}

export let updateMessage = async (req, res)=>{
    let {id} = req.params;          

    let {fullName, email, phone, country, projectType, budget, message} = req.body;

    try {
        let result = await pool.query(`UPDATE contact_message set fullName = $1, email = $2, phone = $3, country = $4, projectType = $5, budget = $6, message = $7 WHERE id = $8 RETURNING *`,[fullName, email, phone, country, projectType, budget, message, id]);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json(error.message);
        console.log(error.message)
    }


}

export let deleteMessage = async (req, res) => {
    let {id} = req.params;

    try {
        let result = await pool.query("DELETE FROM contact_message WHERE id = $1", [id]);
        res.status(201).json({status:"success", message: "Deleted Successfully"});

    } catch (error) {
        console.log(error.message)
        res.status(500).json(error.message)
    }
    
}

export let searchCountry = async (req, res) => {
    let {country} = req.query;

    try {
        let search = await pool.query("SELECT * FROM contact_message WHERE country ILIKE $1", [`%${country}%`]);
        res.status(201).json(search.rows)
    } catch (error) {
        console.log(error.message)
        res.status(500).json(error.message)
    }
}