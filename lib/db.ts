import { init } from "@instantdb/react";

const APP_ID = "4e855566-6cba-4bb8-aa6f-7b727e9326e4";

// Define schema for contact form submissions
const schema = {
  contacts: {
    name: "string",
    email: "string",
    phone: "string",
    message: "string",
    createdAt: "number",
  },
};

export const db = init({ appId: APP_ID });
