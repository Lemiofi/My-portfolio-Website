import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const service = (body.service ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!service) {
      return NextResponse.json(
        { error: "Please select a service you are interested in." },
        { status: 400 }
      );
    }

    if (!message || message.length < 8) {
      return NextResponse.json(
        { error: "Please include a brief message (at least 8 characters)." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        receivedAt: new Date().toISOString(),
        summary: { name, email, service },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
