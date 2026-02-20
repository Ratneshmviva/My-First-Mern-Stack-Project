const express = require('express')
const app = express()
const port = 5000
const mongoDbConnect = require("./db.js");
const cors = require('cors');
const form = require('./model/form.js');
const bcrypt = require('bcrypt');
const SignUp = require('./model/signup.js');



mongoDbConnect();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173"
}))

app.get('/', (req, res) => {
  res.send('Hello World! this is my first server')
})

app.post("/createForm", async (req, res) => {
  try {
    const { formData } = req.body;
    if (!formData.emailId || !formData.password || !formData.websiteName) {
      return res.status(400).json({ message: "missing require fields" });
    }
    const newFormData = new form({
      emailId: formData.emailId,
      password: formData.password,
      websiteName: formData.websiteName,
    })

    await newFormData.save();

    res.status(200).json({ message: "password saved successfully" });
  } catch (error) {
    console.log("Error while saving a password");
    res.status(400).json({ message: "Error while saving password" })

  }
})

app.get('/readForm', async (req, res) => {
  try {
    const formReaddata = await form.find();
    if (!formReaddata || formReaddata.length === 0) {
      return res.status(400).json({ message: "No password is save" });
    }
    res.status(200).json({ formReaddata });
  } catch (error) {
    console.log("Error while fetching password")
    res.status(400).json({ message: "Error while fetching a password" })

  }
})

app.put('/updateForm/:Id', async (req, res) => {
  try {
    const { Id } = req.params;

    const isId = await form.findById(Id);

    if (!isId) {
      return res.status(404).json({ message: "Id not Found" })
    }

    const { formData } = req.body;

    if (!formData.emailId || !formData.password || !formData.websiteName) {
      return res.status(400).json({ message: "Missing require fields" });
    }

    const updateFormData = await form.findByIdAndUpdate(Id, { emailId: formData.emailId, password: formData.password, websiteName: formData.websiteName });

    if (!updateFormData) {
      return res.status(400).json({ message: "Updating data failed" })
    }
    res.status(200).json({ message: "Updated Successfully" });
  } catch (error) {
    console.log("Error while updating a password");
    res.status(400).json({ message: "Error while updating a password" })

  }
})

app.delete('/deletePassword/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const isId = await form.findById(id);

    if (!isId) {
      return res.status(404).json({ message: "Id not found" })
    }
    const deletePassword = await form.findByIdAndDelete(id);

    if (!deletePassword) {
      return res.status(400).json({ message: "password is not deletected" })
    }
    res.status(200).json({ message: "password deltected successfully" })
  } catch (error) {

    console.log("Error while detected  a password")
    res.status(400).json({ message: "Error while deleting a password" })

  }
})

app.post("/signup",async (req,res)=>{
  try {
    const {name,email,password} = req.body;
    console.log(name,email,password)

    if(!name || !email || !password){
      return res.status(400).json({message:"All input are required"})
    }

    const isEmailExit  = await SignUp.findOne({email });

    if(isEmailExit){
      return res.status(400).json({message:"Email is already registed"});
    }

    const hashPassword = await bcrypt.hash(password,10);

    const createUser = new SignUp({name , email,password:hashPassword});

    await createUser.save();

    return res.status(200).json({message:"Account created successfully"});

  } catch (error) {

    console.log("Error while creating a account");
    res.status(400).json({message:"Error while creating a account"})
    
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})