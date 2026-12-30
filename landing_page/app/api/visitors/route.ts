import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

export const dynamic = "force-dynamic";

const REDIS_KEY = "portfolio:visits";
const FALLBACK_FILE = path.join(os.tmpdir(), "priyank-portfolio-visits.json");

async function readOrIncrementFallback(increment: boolean): Promise<number> {
  let count = 0;
  try {
    const raw = await fs.readFile(FALLBACK_FILE, "utf8");
    const parsed = JSON.parse(raw) as { count?: number };
    if (typeof parsed.count === "number" && Number.isFinite(parsed.count)) {
      count = parsed.count;
    }
  } catch {
    count = 0;
  }

  if (increment) {
    count += 1;
    try {
      await fs.writeFile(FALLBACK_FILE, JSON.stringify({ count }), "utf8");
    } catch {
      // Ignore ephemeral filesystem errors
    }
  }

  return count;
}

async function queryUpstash(increment: boolean): Promise<number | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const command = increment ? "incr" : "get";
  const endpoint = `${url.replace(/\/$/, "")}/${command}/${encodeURIComponent(REDIS_KEY)}`;

  const res = await fetch(endpoint, {
    method: increment ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { result?: number | string | null };
  const parsed = Number(data?.result ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

async function handleVisitors(increment: boolean) {
  try {
    const upstashCount = await queryUpstash(increment);
    if (upstashCount !== null) {
      return NextResponse.json(
        { count: upstashCount, source: "redis" },
        { headers: { "Cache-Control": "no-store" } }
      );
    }
  } catch {
    // Fall back cleanly if Upstash is temporarily unreachable
  }

  const fallbackCount = await readOrIncrementFallback(increment);
  return NextResponse.json(
    { count: fallbackCount, source: "local" },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function GET() {
  return handleVisitors(false);
}

export async function POST() {
  return handleVisitors(true);
}
