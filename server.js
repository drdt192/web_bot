import express from "express"

const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
    console.log("Somebody connected!:", req.headers);
    res.sendFile(process.cwd() + "/public/index.html");
});

app.listen(3000, () => {
    console.log("Web_bot online at http://localhost:3000/");
});