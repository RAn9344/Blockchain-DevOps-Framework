// Node.js backend placeholder
const express = require("express");
const Web3 = require("web3");
const app = express();
app.use(express.json());

const web3 = new Web3("http://127.0.0.1:7545"); // Ganache
const contractABI = require("./contractABI.json");

const contractAddress = "YOUR_CONTRACT_ADDRESS";
const contract = new web3.eth.Contract(contractABI, contractAddress);

const adminAccount = "GANACHE_ACCOUNT_ADDRESS";

// Upload Certificate
app.post("/upload", async (req, res) => {
  const { certId, name, course, hash } = req.body;

  await contract.methods
    .issueCertificate(certId, name, course, hash)
    .send({ from: adminAccount, gas: 3000000 });

  res.json({ message: "Certificate Uploaded Successfully" });
});

// Verify Certificate
app.post("/verify", async (req, res) => {
  const { certId, hash } = req.body;

  const result = await contract.methods
    .verifyCertificate(certId, hash)
    .call();

  res.json({ valid: result });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
