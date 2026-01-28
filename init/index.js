const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
};

const initDB = async () => {
  await Listing.deleteMany({});
  let datas= initData.data.map((obj)=> ({...obj,owner: "696f35b71c94ec1cf8ffb677"}));
  await Listing.insertMany(datas);
  console.log("data was initialized");
};

initDB();
