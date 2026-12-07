// Stand-in for Claude in emulator tests (AI_FAKE=1). Not deployed (see firebase.json ignore).
export default async function fake(system, content) {
  const t = String(content);
  if (system.includes("agent profile")) return /zelle|crypto|whatsapp/i.test(t)
    ? { risk: "high", reasons: ["Asks to be paid outside Caravan"], action: "hold" } : { risk: "low", reasons: [], action: "none" };
  if (system.includes("credentials that remote agents")) return { recommendation: "needs_human", confidence: "low", checked: "Fake reviewer", concerns: [], fraud: /fake/i.test(t) };
  if (system.includes("chat message")) {
    const scam = /zelle|gift card|password/i.test(t);
    return { scam, severity: scam ? "high" : "low", type: scam ? "off_platform_payment" : "none", explanation: scam ? "Asks the client to pay by Zelle." : "Fine.", warnOther: scam };
  }
  if (/refund/i.test(t)) return { category: "refund", needsHuman: true, summary: "Wants a refund", reply: "Thanks, the team will look into this within two business days.\n\nCaravan Support", fraudReport: null };
  if (/scam/i.test(t)) return { category: "fraud_report", needsHuman: true, summary: "Reports a scammer", reply: "Thanks for telling us.\n\nCaravan Support", fraudReport: { suspect: "an agent", details: "Asked for Zelle" } };
  return { category: "account", needsHuman: false, summary: "How to sign in", reply: "You can sign in with Google or an emailed link.\n\nCaravan Support", fraudReport: null };
}
