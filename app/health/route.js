export async function GET() {
  return Response.json({
    roll_no: "2500320100185",
    problem: "Problem 2",
    commit: process.env.VERCEL_GIT_COMMIT_SHA || "local"
  });
}