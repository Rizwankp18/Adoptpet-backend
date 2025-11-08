const { addPetController, getPetDetailsController, deletepetController, homepetController, getAllPetController, getSpecificPetController, dashBoardPetController, getSpecificPetDetailsController, updatePetDetailsController } = require("./controller/petController")
const { registerController, userLoginController, adminLoginController } = require("./controller/usercontroller")

// import express

const express =require("express")
const jwtMiddleware = require("./middlewares/jwtMiddleware")
const { fillAdpotionForm, updateStatusController, getUserrequestController, profileGetController, adminAllUsersGetController, AllUsersGetController, getAllUsersController, updateStatusApproveController, updateStatusRejectController, deleteFormController } = require("./controller/formsController")

// instance
 const routes = new express.Router()
 

// admin
//  path
// register
routes.post ("/register",registerController)

// login 
routes.post ("/login",userLoginController)

// add pet admin path
routes.post("/add-pet",addPetController)
// get pet at admin
routes.get("/getAdminPet",getPetDetailsController)
// delete user book
routes.delete("/deletepet/:id",deletepetController)
// get pet at dashboard

routes.get("/getPet",dashBoardPetController)
// get all limited users requets
routes.get("/getAllUsers",adminAllUsersGetController)
// get all users
routes.get("/allUsersReq",getAllUsersController)
// get specific pet details
routes.get("/editPet/:id",getSpecificPetDetailsController)
// update pet details
routes.put("/update",updatePetDetailsController)
// update status approved
routes.put("/approve/:id",updateStatusApproveController)

routes.put("/reject/:id",updateStatusRejectController)

// admin login
routes.post ("/adminLogin",adminLoginController)




// user
// get home pets
routes.get("/getHomePet",homepetController)
// get all pets
routes.get("/allPets",jwtMiddleware,getAllPetController)
// get a specific pet details
routes.get("/petdetails/:id",getSpecificPetController)
// get a specific in adopt form pet details
routes.get("/adoptionForm/:id",getSpecificPetController)
// adopt form
routes.post("/adoptform",jwtMiddleware,fillAdpotionForm)
// update status
routes.put("/status-update",jwtMiddleware,updateStatusController)
// get user requests
routes.get("/getRequests",jwtMiddleware,getUserrequestController)
// get profile user
routes.get("/profileForm",jwtMiddleware,profileGetController)


module.exports = routes