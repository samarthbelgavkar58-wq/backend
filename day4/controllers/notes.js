const auth = require("../middleware/auth");
const Notebook=require("../model/notes")


const createNotebook = async (req,res) => {
    try {
        const{heading,content}=req.body;
        const data=await Notebook.create({heading,content})

        res.json({
            message:"Notebook created successfully",
            data
        })
    }
    catch (error) {
        res.send(error.message);
    }
}

const getNotes=async (req,res) => {
    try{
const allnotebooks=await Notebook.find();
    res.json({
        allnotebooks
    })

    }
    catch (error){
        res.send(error.message);
    }
}
const updateNotebook = async (req, res) => {
  try {

    const id = req.params.id;

    const { name, heading,content } = req.body;

    const updateNotes = await Notebook.findByIdAndUpdate(
      id,
      { name, heading ,content},
      { new: true }
    );

    if (!updateNotes) {
      return res.send("Notes is not found");
    }

    res.json({
      message: "Notes updated successfully",
      updateNotes
    });

  } catch (error) {
    res.send(error.message);
  }
}
const deleteNotebook =async(req,res) => {
    try{
        const id=req.params.id;
        const notebook=await Notebook.findByIdAndDelete(id);
        if(!notebook){
            return res.send("notebook not found");
        }
        res.send("notes is deleted");
    }
    catch (error){
        res.send(error.message);
    }
}


module.exports={createNotebook,getNotes,updateNotebook,deleteNotebook};