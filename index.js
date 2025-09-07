import express from 'express';
import path from "path";
import {fileURLToPath} from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/", (req, res) => res.sendFile("./index.html", {root: __dirname}))
app.get("/about", (req, res) => res.sendFile("about.html", {root: __dirname}))
app.get("/contact-me", (req, res) => res.sendFile("./contact-me.html", {root: __dirname}))
app.use((req, res) => res.sendFile("./404.html", {root: __dirname}))

const PORT = 8080;
app.listen(PORT, (error) => {
    if (error){
        throw error;
    }
    console.log(`My first Express app - listening on port ${PORT}!`)
})