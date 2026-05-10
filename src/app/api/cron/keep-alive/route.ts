import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { error } = await supabase.from("cabins").select("id").limit(1);
    if (error) throw error;

    console.log("Keep-alive ping successful");
    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Keep-alive ping failed:", error);
    return NextResponse.json(
      { success: false, error: "Database ping failed" },
      { status: 500 },
    );
  }
}
