
const WEBHOOK_URL =
  "/n8n/webhook-test/projectmentor-ideas";

export async function generateIdeas(student) {
  const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  if (!response.ok) {
    throw new Error("Could not connect to n8n.");
  }

  const data = await response.json();

  if (!Array.isArray(data.ideas)) {
    throw new Error("Invalid response from n8n.");
  }

  return data.ideas;
}
