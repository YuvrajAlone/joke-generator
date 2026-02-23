import express from "express"
import axios from "axios"
import bodyParser from "body-parser";

const app = express();
const port = 3000;
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/" ,(req , res)=>{
    res.render("index.ejs");
})

app.post("/" , async (req , res) =>{
    console.log(req.body);
    console.log(result.data);
    try{
        const result = await axios.get("https://v2.jokeapi.dev/joke/"+ req.body.category +"?type=twopart")
        res.render("index.ejs" , {data: {
            setup : result.data.setup,
            delivery : result.data.delivery,
        } })
    }catch(error){
        res.status(400).send(error.message);
    }
});


app.listen(port, () =>{
    console.log(`Server running captain ${port}`);
});