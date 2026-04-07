// import the model data
let users = require("../model/userModel")

//api call to get all the users, controller
exports.getAllUsers = (req, res) => {
    res.json(users); // send all the users to the response
}

// get the single user based on the id

exports.getUserId = (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(user => user.id === id);

    if(!user){
        return res.status(404).json({
            message:"User is not found"
        })
    }
    res.json(user)
}

//Post -> To create the new user

exports.createUser = (req, res) => {
    const {name, age} = req.body;

    // validation
    if(!name){
        return res.status(404).json({
            message:"Name is required"
        })
    }
    if(!age){
        return res.status(404).json({
            message:"Age is required"
        })
    }

    // create the new user
    const newUser = {
        id: users.length + 1,
        name,
        age 
    } 

    users.push(newUser); //push the new user to the users list

    res.status(201).json({
        message:"User is created successfully",
        data: newUser
    })
}

// delete
exports.deleteUser = (req, res) => {
        const id = parseInt(req.params.id);

        // find the index
        const index = users.findIndex(user => user.id === id)
    
        // validation
        if(index === -1){
            return res.status(404).json({
                success:false,
                message:"User is not found"
            })
        }

        // remove the user

        const deletedUser = users.splice(index, 1);

        res.json({
            success:true,
            message:"User is deleted successfully",
            data: deletedUser
        })

    }
// update
exports.updateUser = (req, res) => {
        const id = parseInt(req.params.id);

        // find the index
        const index = users.findIndex(user => user.id === id)
    
        // validation
        if(index === -1){
            return res.status(404).json({
                success:false,
                message:"User is not found"
            })
        }
        const newUser =req.body;

        // update the user

        users[index] = { ...users[index], ...newUser };

        res.json({
            success:true,
            message:"User is updated successfully",
            data: newUser
        })

    }