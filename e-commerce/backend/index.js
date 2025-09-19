//importing
const express=require("express")
require("./connection")
var userModel=require("./model/user")
var productModel=require("./model/product")
var cartModel=require("./model/cart")
var cors = require('cors')


//initialising
const app= express()
//mid
app.use(express.json())
app.use(cors())


// login
app.post("/login", async (req, res) => {
  try { 
    const user = await userModel.findOne({ Email: req.body.Email });
    if (!user) {
      return res.send({success:false, message:"User not found"});
    }
    if (user.Password === req.body.Password) {
      return res.send({
        success:true,
        message: "Logged in successfully",
        userType: user.userType,
        name: user.Username,       
        email: user.Email,     
        userId: user._id
      });
    } else {
      return res.send({success:false,message:"Invalid credentials"});
    }
  } catch (error) {
    console.log(error);
    return res.send({success:false,message:"An error occurred"});
  }
})
//User api
// to create signup data
app.post("/signup", async (req, res) => {
  try {
    const exist = await userModel.findOne({ Email: req.body.Email })
    const usernameexist =await userModel.findOne({Username: req.body.Username})
    if(usernameexist){
      return res.json({success:false,message:"username already exist"})
    }
    if(exist){
      return res.json({success:false,message:"Email already exist"})
    }
    await userModel(req.body).save();
    res.send({success:true,message:"Signed up successful!!"});
  } catch (error) {
    console.log(error);
  }
});


app.get("/view",async(req, res)=>{
    var newdata=await userModel.find()
    res.send(newdata)
})

app.put("/update/:id",async(req, res)=>{
    await userModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data updated")
})

//prouct api
app.post("/add/product/",async(req, res)=>{
    await productModel(req.body).save()
    res.send("Data Added")
})

app.get("/view/product",async(req, res)=>{
    var newdata=await productModel.find()
    res.send(newdata)
})

app.delete("/remove/product/:id",async(req, res)=>{
    await productModel.findByIdAndDelete(req.params.id)
    res.send("Data Deleted")
})

app.put("/update/product/:id",async(req, res)=>{
    await productModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data updated")
})

//cart api
app.post("/add/cart:id",async(req, res)=>{
    await cartModel(req.body).save(req.params.id,req.body)
    res.send("Data Added")
})

app.get("/view/cart",async(req, res)=>{
    var newdata=await cartModel.find()
    res.send(newdata)
})

app.delete("/remove/cart/:id",async(req, res)=>{
    await cartModel.findByIdAndDelete(req.params.id)
    res.send("Data Deleted")
})

app.put("/update/cart/:id",async(req, res)=>{
    await cartModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data updated")
})


//port setting
app.listen(3005,()=>{
    console.log("port is running")
})