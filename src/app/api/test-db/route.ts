import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;

    const dbName = process.env.MONGODB_DB || "aura";

    const database = client.db(dbName);

    await database.command({ ping: 1 });

    return NextResponse.json({
      success: true,
      message: "MongoDB Atlas connected successfully!",
      database: dbName,
    });
  } catch (error) {
    console.error("MongoDB Connection Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "MongoDB connection failed.",
      },
      { status: 500 }
    );
  }
}
