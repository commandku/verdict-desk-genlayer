import { createClient } from "https://esm.sh/genlayer-js@2.2.1";
import { studioDevnet } from "https://esm.sh/genlayer-js@2.2.1/chains";

const chain = {
  ...studioDevnet,
  id: 61997,
  rpcUrls: { default: { http: ["https://studio-next.genlayer.com/api"] } }
};

const client = createClient({ chain });
const targets = [
  {
    name: "Claim Receipt Registry",
    address: "0x6c25Bf268392E7fC959534c32E0431F6C2C80992",
    countId: "claim-live-count",
    latestId: "claim-live-latest"
  },
  {
    name: "Milestone Verdict Registry",
    address: "0x2411dC37eeD3fA6a8F9c6cC3D5d5f4B1c2E38A4f",
    countId: "milestone-live-count",
    latestId: "milestone-live-latest"
  }
];

async function refreshLiveState() {
  const status = document.querySelector("#live-status");
  status.textContent = "Reading both contracts from Studio Next now.";
  for (const target of targets) {
    const countEl = document.querySelector(`#${target.countId}`);
    const latestEl = document.querySelector(`#${target.latestId}`);
    try {
      const count = await client.readContract({
        address: target.address,
        functionName: "get_count",
        args: []
      });
      const latest = await client.readContract({
        address: target.address,
        functionName: "get_latest",
        args: []
      });
      countEl.textContent = String(count);
      latestEl.textContent = typeof latest === "string" ? latest : JSON.stringify(latest);
    } catch (error) {
      countEl.textContent = "RPC read unavailable";
      latestEl.textContent = `${target.name} read failed in this browser session. Recorded finalized receipts below remain auditable in Studio and the explorer.`;
    }
  }
  status.textContent = "Live read finished. Refresh any time to call get_count and get_latest again.";
}

document.querySelector("#refresh-live").addEventListener("click", refreshLiveState);
refreshLiveState();
