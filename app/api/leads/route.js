import db from "../../../lib/db";

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, phone, city, service, description } = body;

    // SAVE LEAD
    const [leadResult] = await db.query(
      `INSERT INTO leads
      (name, phone, city, service, description)
      VALUES (?, ?, ?, ?, ?)`,
      [name, phone, city, service, description],
    );

    const leadId = leadResult.insertId;

    // TEMPORARY PROVIDERS
    // later replace with rotation logic
    const finalProviders = [1, 2, 3];

    // GET PROVIDER DETAILS
    const [providerRows] = await db.query(
      `SELECT * FROM providers
       WHERE id IN (?)`,
      [finalProviders],
    );

    // CHECK QUOTA
    const availableProviders = providerRows.filter(
      (provider) => provider.leads_received < provider.quota,
    );

    // CHECK IF ENOUGH PROVIDERS AVAILABLE
    if (availableProviders.length < 3) {
      return Response.json({
        message: "Not enough providers available",
      });
    }

    // SAVE ASSIGNMENTS
    for (const provider of availableProviders) {
      await db.query(
        `INSERT INTO assignments
         (lead_id, provider_id)
         VALUES (?, ?)`,
        [leadId, provider.id],
      );

      // UPDATE LEADS RECEIVED
      await db.query(
        `UPDATE providers
         SET leads_received = leads_received + 1
         WHERE id=?`,
        [provider.id],
      );
    }

    return Response.json({
      message: "Lead assigned successfully",
    });
  } catch (error) {
    console.log(error);

    return Response.json({
      message: error.message,
    });
  }
}
