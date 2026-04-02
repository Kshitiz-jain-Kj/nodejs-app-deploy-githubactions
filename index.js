import express from "express";

const app = express()
const PORT = process.env.PORT || 8080

app.use(express.static('public'))


app.get('/',(req,res)=>{
    return res.json({msg:'Hello from the server Final v2 \n Working fine and pushed via github actions.'})
})
app.listen(PORT,()=>{
    console.log(`Server running at PORT ${PORT}`)
})