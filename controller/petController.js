const pets = require("../models/AddPetModel")

exports.addPetController =async (req,res)=>{
    const {petName,breed,age,Vaccinated,diet,vetCheck,gender,about,imgUrl}=req.body

try {
    const existingPet = await pets.findOne({petName})
    if (existingPet) {

        res.status(406).json(`pet already exist`)
    }else{
            const newPet = new pets({
                petName,breed,age,Vaccinated,diet,vetCheck,gender,about,imgUrl
            })
            await newPet.save()
            res.status(200).json(newPet)}
        } catch (error) {
    res.status(500).json(error)
}


}
// get admin pets
exports.getPetDetailsController = async (req,res)=>{
    try {
        const getAllPet =await pets.find()
        res.status(200).json(getAllPet)
    } catch (error) {
        res.status(500).json(error)
    }
}

// delete user book
exports.deletepetController = async (req,res)=>{
  const {id} = req.params

  try {
    await pets.findByIdAndDelete({_id:id})
    res.status(200).json("pet deleted")
  } catch (error) {
    res.status(500).json(error)
  }
}
// landing explore
exports.homepetController =async (req,res)=>{

  try {

    const allHomepet= await pets.find().sort({_id : -1}).limit(3)
    res.status(200).json(allHomepet)
    
  } catch (error) {
    res.status(500).json(error)
  }

}
// browser get
exports.getAllPetController =async (req,res)=>{
const {search} = req.query

const query = 
{breed:{
      $regex : search ,$options : "i"
    }

  }

try {
    const getAllPet= await pets.find(query)
    res.status(200).json(getAllPet)
    
} catch (error) {
    res.status(500).json(error)
}

}

// get book details
exports.getSpecificPetController= async (req,res)=>{
const {id} = req.params
console.log(id);



  try {
const getaPet= await pets.find({_id:id})
    res.status(200).json(getaPet)

    
  } catch (error) {
    res.status(500).json(error)
  }
}

// get pet at dashboard
exports.dashBoardPetController =async (req,res)=>{

  try {

    const dashBoardPet= await pets.find().sort({_id : -1}).limit(3)
    res.status(200).json(dashBoardPet)
    
  } catch (error) {
    res.status(500).json(error)
  }

}

// get specific pet details in admin
exports.getSpecificPetDetailsController =  async (req,res)=>{

const {id} = req.params
console.log(id);



  try {
const getaPetDetails= await pets.find({_id:id})
    res.status(200).json(getaPetDetails)

    
  } catch (error) {
    res.status(500).json(error)
  }
}


// update pet details
exports.updatePetDetailsController = async (req,res)=>{
    const {_id,petName,breed,age,Vaccinated,diet,vetCheck,gender,about,imgUrl}=req.body

    try {
      const updatePet = await pets.findByIdAndUpdate({_id},{petName,breed,age,Vaccinated,diet,vetCheck,gender,about,imgUrl},{new:true})
      res.status(200).json(updatePet)
    } catch (error) {
      res.status(500).json(error)
    }


}





