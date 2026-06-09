import { NextResponse } from "next/server";
import { getPosts } from "@/lib/data/posts";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? undefined;
  const category = searchParams.get("category") ?? undefined;
  const tag = searchParams.get("tag") ?? undefined;
  const page = Number(searchParams.get("page") ?? "1") || 1;
  const pageSize = Number(searchParams.get("pageSize") ?? "6") || 6;

  const result = await getPosts({ q, category, tag, page, pageSize });
  return NextResponse.json(result);
}
