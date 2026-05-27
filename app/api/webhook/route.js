import db from "../../../lib/db";

export async function POST(request) {
  try {
    const body = await request.json();

    const { eventId } = body;

    // CHECK IF EVENT ALREADY EXISTS
    const [existing] = await db.query(
      `SELECT * FROM webhook_events
       WHERE event_id=?`,
      [eventId],
    );

    // IDEMPOTENCY CHECK
    if (existing.length > 0) {
      return Response.json({
        message: "Webhook already processed",
      });
    }

    // SAVE EVENT
    await db.query(
      `INSERT INTO webhook_events
       (event_id)
       VALUES (?)`,
      [eventId],
    );

    // RESET QUOTA
    await db.query(
      `UPDATE providers
       SET leads_received = 0`,
    );

    return Response.json({
      message: "Webhook processed successfully",
    });
  } catch (error) {
    return Response.json({
      message: error.message,
    });
  }
}
