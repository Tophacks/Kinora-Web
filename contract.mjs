// Browser port of the Kinora Enterprise scripted-demo contract. Not inference.
export function runEnterprise(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload) ||
      Object.keys(payload).sort().join(",") !== "scenario,user_text,version") throw Error("Invalid fields");
  if (payload.version !== "kinora.enterprise/1" || payload.scenario !== "communication-practice") throw Error("Unsupported contract");
  const text = payload.user_text;
  if (typeof text !== "string" || [...text].length < 1 || [...text].length > 1000 || !text.trim()) throw Error("Invalid text");
  return {mode:"scripted-demo",reply:"Thanks for explaining. Let's consider the next step."};
}
