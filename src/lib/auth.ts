import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_DB_URL as string);
const db = client.db("market_place");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "user",
        input: false,
      },
      isBanned: {
        type: "boolean",
        required: true,
        defaultValue: false,
        input: false,
      },
      wishlist: {
        type: "string[]",
        required: true,
        defaultValue: [],
        input: false,
      },
      sellerStatus: {
        type: "string",
        required: false,
      },
      businessName: {
        type: "string",
        required: false,
      },
      businessDescription: {
        type: "string",
        required: false,
      },
      nid: {
        type: "string",
        required: false,
        input: false,
      },
      profileImage: {
        type: "string",
        required: false,
      },
      phone: {
        type: "string",
        required: false,
      },
      address: {
        type: "string",
        required: false,
      },
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  hooks: {
    // Block banned accounts from signing in with email + password.
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-in/email") return;

      const email = ctx.body?.email;
      if (typeof email !== "string" || email.length === 0) return;

      const record = await ctx.context.internalAdapter.findUserByEmail(email);
      const isBanned = (record?.user as { isBanned?: boolean } | undefined)?.isBanned;
      if (isBanned === true) {
        throw new APIError("FORBIDDEN", {
          code: "USER_BANNED",
          message: "This account has been banned.",
        });
      }
    }),
  },
});
