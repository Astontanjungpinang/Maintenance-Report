import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const gasUrl = process.env.MAINTENANCE_GAS_URL;
    const secretKey = process.env.API_SECRET_KEY;

    if (!gasUrl || !secretKey) {
      return NextResponse.json(
        { status: "error", message: "Konfigurasi server belum lengkap (.env)." },
        { status: 500 }
      );
    }

    const response = await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, secretKey }),
      cache: "no-store",
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Terjadi kesalahan server";
    return NextResponse.json({ status: "error", message }, { status: 500 });
  }
}
