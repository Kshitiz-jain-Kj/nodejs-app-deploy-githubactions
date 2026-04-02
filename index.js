import express from "express";

const app = express()
const PORT = process.env.PORT || 8080

app.use(express.static('public'))


app.get('/',(req,res)=>{
    return res.json({msg:'Hello from the server Final changed for testing purposes. v1'})
})
app.listen(PORT,()=>{
    console.log(`Server running at PORT ${PORT}`)
})