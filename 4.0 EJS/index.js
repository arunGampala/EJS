import express from "express";
const app = express();
const port = 3000;

app.get("/",(req,res) => 
{    
    const today = new Date();
    const day = today.getDay();

    let dayd = "weekday";
    let advd = " work hard";

    if(day === 0 || day ===1)
    {
        dayd = "weekend";
        advd = "enjoy hard";
    }

    res.render("index.ejs",{day:dayd,advice:advd});
});

app.listen(port,() =>
{
    console.log(`listening on port ${port}`);
});