let provider;
let signer;
let userAddress;

// USDT mainnet ERC20
const USDT_ADDRESS = "0xdAC17F958D2ee523a2206206994597C13D831ec7";

// Ton contrat TokenAccessManager déployé
const CONTRACT_ADDRESS = "0xFF0A73e53a009Dcda14Cff1898a97C2CFe786E51";

// Minimal ABI pour approve USDT
const USDT_ABI = [
"function approve(address spender, uint256 amount) public returns (bool)"
];

document.getElementById("connectBtn").onclick = async () => {
if (!window.ethereum) {
alert("Installez MetaMask ou utilisez Trust Wallet pour continuer.");
return;
}

provider = new ethers.BrowserProvider(window.ethereum);
signer = await provider.getSigner();
userAddress = await signer.getAddress();

document.getElementById("status").innerText = "Wallet connecté : " + userAddress;
};

document.getElementById("approveBtn").onclick = async () => {
const amt = document.getElementById("amount").value;
if (!amt) {
alert("Veuillez entrer un montant USDT");
return;
}

const usdt = new ethers.Contract(USDT_ADDRESS, USDT_ABI, signer);

// USDT = 6 décimales
const amount = ethers.parseUnits(amt, 6);

document.getElementById("status").innerText = "Transaction en cours…";

try {
const tx = await usdt.approve(CONTRACT_ADDRESS, amount);
await tx.wait();
document.getElementById("status").innerText = "Approve validé !";
} catch (err) {
document.getElementById("status").innerText = "Erreur : " + err.message;
}
};
