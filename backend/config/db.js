import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://ck7630234_db_user:6lZJMixLkAydTEI9@cluster0.jhir60k.mongodb.net/Expense",
    )
    .then(() => console.log("DB Connected"));
};
