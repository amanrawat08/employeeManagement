// Starts and listens for HTTP requests

import app from "./src/app.js";

const PORT = 5000;

app.listen(PORT , ()=>{
    console.log(`Server running on port: ${PORT}`);
});