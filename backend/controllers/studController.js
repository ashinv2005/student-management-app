import Student from "../model/student.js"



export const createStud = async (req, res) => {
    try {
        console.log("working........................................");
        
        const studnt = await Student.create(req.body)
        res.json(studnt)

    } catch (error) {
        res.json({ message: error.message })
    }
}

export const getAll = async (req, res) => {
    try {
        const all = await Student.find()
        res.json(all)
    } catch (error) {
        res.json({ message: error.message })
    }
}

export const updateStd = async (req, res) => {
    try {
        const stud = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }

        )
        if (!stud) {
            return res.json({ message: "Student not found" });

        }
        res.json(stud)
    } catch (error) {
        res.json({message:error.message})
    }
}

export const deleteStudent = async (req,res) => {
    try {
        const stude = await Student.findByIdAndDelete(req.params.id)
        if(!stude){
            return res.json({ message: "Student not found" });
        }
        res.json({message:"student deleted sucessfuly"})
    } catch (error) {
        res.json({message:error.message})
    }
}