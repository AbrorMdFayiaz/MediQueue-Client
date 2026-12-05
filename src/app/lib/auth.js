import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
// import { betterAuth } from "better-auth"
import { jwt } from "better-auth/plugins"


const client = new MongoClient(process.env.MONGODB_CLIENT);
const db = client.db("mediQueue");


export const auth = betterAuth({
      emailAndPassword: { 
    enabled: true,
    autoSignIn: false,
  }, 
  baseURL: process.env.BETTER_AUTH_URL, 
  socialProviders: { 
    google: { 
      clientId: process.env.GOOGLE_CLIENT_ID, 
      clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
    }, 
  }, 
    database: mongodbAdapter(db, { client }),
      user: {
    modelName: "users",
  },
  session: {
    cookieCache : {
      enabled: true,
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    },
  }
  ,
  plugins: [
        jwt(), 
    ]
});


// import { betterAuth } from "better-auth";
// import { mongodbAdapter } from "better-auth/adapters/mongodb";
// import { MongoClient } from "mongodb";
// import { jwt } from "better-auth/plugins";

// // MongoDB connection
// const client = new MongoClient(process.env.MONGODB_CLIENT);
// const db = client.db("mediQueue");

// // Better Auth configuration
// export const auth = betterAuth({

//   emailAndPassword: {
//     enabled: true,
//     autoSignIn: false,
//   },

//   baseURL: process.env.BETTER_AUTH_URL,

//   socialProviders: {
//     google: {
//       clientId: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//     },
//   },

//   database: mongodbAdapter(db, { client }),

//   user: {
//     modelName: "users",
//   },

//   session: {
//     cookieCache: {
//       enabled: true,
//       strategy: "jwt",
//       maxAge: 60 * 60 * 24 * 7,
//     },
//   },

//   // JWT plugin
//   plugins: [
//     jwt(),
//   ],

// });