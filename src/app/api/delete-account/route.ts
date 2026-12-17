import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const createReference = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";

  for (let i = 0; i < 8; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }

  return `KRZ-DEL-${code}`;
};

// TODO: this only validates the email and returns a reference.
// Connect it to the real backend to actually delete accounts.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  await wait(1400 + Math.random() * 1200);

  return NextResponse.json(
    { status: "received", reference: createReference(), email },
    { status: 202 },
  );
}
