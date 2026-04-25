import { NextRequest, NextResponse } from "next/server";
import { ContactInquirySchema } from "@/lib/schemas/contact.schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = ContactInquirySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: "Invalid request data", errors: result.error.issues },
        { status: 400 },
      );
    }

    // Forward to backend when available:
    // await apiClient.post("/inquiries", result.data);

    console.log("[Contact Inquiry Received]", {
      fullName: result.data.fullName,
      email: result.data.email,
      topic: result.data.topic,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been received. We will respond within 2 hours.",
      referenceId: `INQ-${Date.now()}`,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
