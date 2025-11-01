import { createClient } from "./client.js";

import { address} from "@solana/kit";

quickStart();

async function quickStart() {
  console.log("first debug");
  const client = createClient();
  const account = address("DaWE1Ypemtf94f59mfgKUaoTV8Yf2VztFuWAFCERvUp2");
  console.log("Hi");
  const {value} = await client.rpc.getBalance(account).send();
  console.log(`Balance: ${value} lamports...`);
}