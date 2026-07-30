const mongoose = require("mongoose")

const connection = (URL) => {
   
        mongoose.connect(URL);

        const db = mongoose.connection

        db.once("open", () => {
            console.log("DB Connected");
        })
}

module.exports = connection