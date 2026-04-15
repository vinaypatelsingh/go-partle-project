import { connectDB } from "@/lib/db";
import Requirement from "@/models/Requirement";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const data = await Requirement.create(body);

    return Response.json({
      success: true,
      data,
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const data = await Requirement.find({}).sort({ createdAt: -1 });
    return Response.json({ success: true, data });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
