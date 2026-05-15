const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const { init } = require("../models/review.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("connected to db");

  await Listing.deleteMany({});
  console.log("deleted old data");
// console.log("INITDATA FULL:", initdata);
//   console.log("First item:", initdata.data[0]);
const modifiedData = initData.map((obj) => ({
  ...obj,
  owner: new mongoose.Types.ObjectId("69cd8fc47f4eb423a600fdaf"),
}));

await Listing.insertMany(modifiedData);
  console.log("data was initialized");

  mongoose.connection.close();
}

main().catch((err) => console.log(err));