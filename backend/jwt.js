import jwt from "jsonwebtoken";

const secret = "[i)CyE$+2-WICwgOIU.g-bs/zqj3Q6wt(B)cE9zylZuyfjil9b";
const email = "junaid.qaus@gmail.com";

const token = jwt.sign(
  { email },
  secret,
  { expiresIn: "7d" }
);

console.log(token);