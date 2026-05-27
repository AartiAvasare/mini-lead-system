import db from "../../../lib/db";

export async function GET() {
  try {
    const [providers] = await db.query(`SELECT * FROM providers`);

    return Response.json(providers);
  } catch (error) {
    console.log(error);

    return Response.json({
      message: error.message,
    });
  }
}
