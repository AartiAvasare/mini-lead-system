import db from "../../../lib/db";

export async function POST() {
  try {
    await db.query(
      `UPDATE providers
       SET leads_received = 0`,
    );

    return Response.json({
      message: "Quota reset successful",
    });
  } catch (error) {
    return Response.json({
      message: error.message,
    });
  }
}
