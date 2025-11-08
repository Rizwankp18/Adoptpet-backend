const { json } = require("express")
const pets = require("../models/AddPetModel")
const forms = require("../models/AdpotionForm")

exports.fillAdpotionForm =async (req,res)=>{
const {petName,breed,fullName,phone,reason,location,address,petId} =req.body

try {
    const existingForm = await forms.findOne({petId,usermail:req.payload})
    if (existingForm) {

        res.status(406).json(`form already submitted`)
    }else{
            const newForm = new forms({
                petName,breed,fullName,phone,reason,location,address,petId,usermail:req.payload
            })
            
            await newForm.save()
            res.status(200).json(newForm)}

} catch (error) {
    res.status(500).json(error)
}

}

// update status
exports.updateStatusController = async(req,res)=>{
    const {petId}=req.body
    

try {
    const updateStatus =await pets.findByIdAndUpdate({_id:petId},{status:"unavailable"},{new:true})
    res.status(200).json(updateStatus)
    
} catch (error) {
    res.status(501).json(error)
}

}

exports.getUserrequestController = async (req,res)=>{

const userMail= req.payload

try {
    
const getRequests =await forms.find({usermail:userMail})
res.status(200).json(getRequests)

} catch (error) {
    res.status(500).json(error)
}

}

// profile get
exports.profileGetController =async (req,res)=>{
    const userMail= req.payload

  try {

    const allUserRequest= await forms.find({usermail:userMail}).sort({_id : -1}).limit(3)
    res.status(200).json(allUserRequest)
    
  } catch (error) {
    res.status(500).json(error)
  }

}


exports.adminAllUsersGetController =async (req,res)=>{

  try {

    const allUsersRequests= await forms.find().sort({_id : -1}).limit(2)
    res.status(200).json(allUsersRequests)
    
  } catch (error) {
    res.status(500).json(error)
  }

}



exports.getAllUsersController = async (req,res)=>{
    try {
        const getAll = await forms.find()
        res.status(200).json(getAll)
        
    } catch (error) {
        res.status(500).json(error)
    }
}

// upadte status approve
exports.updateStatusApproveController = async (req,res)=>{
const {id}= req.params
try{
 const updateForm = await forms.findByIdAndUpdate(
{ _id: id },{status:"approved"},{new:true})
    res.status(200).json(updateForm)

   
  } catch (error) {
   
    res.status(500).json({  error });
  
}

}

exports.updateStatusRejectController = async (req,res)=>{
const {id}= req.params
const {petId} = req.body
try{
 const updateForm = await forms.findByIdAndUpdate(
      { _id: id },
      { status: "rejected" },
      { new: true }
    )
    

    if (updateForm) {
      const updatedPet = await pets.findByIdAndUpdate(
        {_id:petId},
        { status: "Available" },
        { new: true }
      );
      return res.status(200).json({ updateForm, updatedPet });
    }

    res.status(404).json({ message: "Form or Pet not found" });
  

  } catch (error) {
    console.error("Error updating reject status:", error);
    res.status(500).json({ message: "Server error", error });
  
}
}



