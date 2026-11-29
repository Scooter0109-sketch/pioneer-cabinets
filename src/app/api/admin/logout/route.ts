import { clearAdminSession } from "@/lib/adminAuth";
import { json } from "@/lib/http";

export async function POST() {
  await clearAdminSession();
  return json({});
}
