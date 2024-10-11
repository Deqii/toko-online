import withAuth from "./middlewares/withAuth";
import { NextResponse } from "next/server";

export function mainMiddleware() {
  const res = NextResponse.next();
  console.log(res);

  return res;
}

export default withAuth(mainMiddleware, ["admin", "auth"]);
