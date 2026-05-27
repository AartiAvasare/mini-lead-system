import db from "../../../lib/db";

export async function POST() {
  try {
    for (let i = 1; i <= 10; i++) {
      await db.query(
        `INSERT INTO leads
        (name, phone, city, service, description)
        VALUES (?, ?, ?, ?, ?)`,
        [`Test User ${i}`, `99999${i}`, "Mumbai", "Service 1", "Test Lead"],
      );
    }

    return Response.json({
      message: "10 leads generated successfully",
    });
  } catch (error) {
    return Response.json({
      message: error.message,
    });
  }
}
