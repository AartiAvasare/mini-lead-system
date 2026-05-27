"use client";

export default function TestToolsPage() {
  async function resetQuota() {
    const res = await fetch("/api/reset-quota", {
      method: "POST",
    });

    const data = await res.json();

    alert(data.message);
  }

  async function generateLeads() {
    const res = await fetch("/api/generate-leads", {
      method: "POST",
    });

    const data = await res.json();

    alert(data.message);
  }
  async function triggerWebhook() {

  const res = await fetch(
    "/api/webhook",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        eventId: "payment-success-1",
      }),

    }
  );

  const data = await res.json();

  alert(data.message);

}

  return (
    <div>
      <h1>Test Tools</h1>

      <button onClick={resetQuota}>Reset Quota</button>

      <br />
      <br />

      <button onClick={generateLeads}>Generate 10 Leads</button>
      <br></br>
      <button onClick={triggerWebhook}>Trigger Webhook</button>
    </div>
  );
}
