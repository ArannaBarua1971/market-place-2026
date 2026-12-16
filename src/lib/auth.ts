import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_DB_URL as string);
const db = client.db("market_place");

export const auth = betterAuth({

  emailAndPassword:{
    enabled:true,
    autoSignIn:false
  },
  user:{
    additionalFields:{
        role:{
            type:"string",
            required:true,
            defaultValue:"user",
            input:false
        }
    }
  },
  database: mongodbAdapter(db, {
    client,
  }),
});