import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const user = store.users.find((u) => u.id === id);
    if (!user) {
      return Response.json({ message: "User not found" }, { status: 404 });
    }
    return Response.json({ data: user });
  }

  return Response.json({ data: store.users });
}
