import { NextRequest, NextResponse } from "next/server";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://leadycrm.ru/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.token || !body.company_id) {
      return NextResponse.json(
        { detail: "Поле token и company_id обязательны" },
        { status: 400 }
      );
    }

    const backendRes = await fetch(`${API_BASE}/bots/activate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: String(body.token).trim(),
        company_id: String(body.company_id).trim(),
      }),
    });

    const data = await backendRes.json();

    if (!backendRes.ok) {
      return NextResponse.json(
        { detail: data.detail || data.message || "Ошибка активации бота" },
        { status: backendRes.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { detail: "Сервис временно недоступен. Попробуйте позже." },
      { status: 503 }
    );
  }
}
