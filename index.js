import express from "express";
const app = express();

const PORT = 3000;


app.get('/', (req,res) =>{
 res.send("hello world")
})

app.get('/tweet',(req,res)=>{
    res.send("your tweet is here!")
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});