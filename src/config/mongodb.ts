import mongoose from "mongoose";
async function mongoDbConnect() {
  if (process.env.MONGODB_URL) mongoose.connect(process.env.MONGODB_URL, {}).then(() => console.log("✅ MongoDb connection successful"));
  else console.log("MONGODB_URL is not defined");
}
export default mongoDbConnect;
