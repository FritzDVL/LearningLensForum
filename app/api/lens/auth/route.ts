import { NextResponse } from "next/server";

/**
 * LENS AUTHORIZATION ENDPOINT
 * 
 * When a user tries to log into your forum, the Lens API calls THIS function.
 * It asks: "Is this user allowed to use the Society Protocol App?"
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { account, signedBy } = body;

    console.log(`Auth request for Account: ${account} signed by: ${signedBy}`);

    /**
     * POLICY: For now, we allow EVERYONE to log in.
     * In the future, you can restrict this to only certain token holders.
     */
    return NextResponse.json({
      allowed: true,
      // We can also tell Lens to pay for the user's "Gas" (transaction fees) here!
      sponsor: true 
    });
  } catch (error) {
    console.error("Auth Endpoint Error:", error);
    return NextResponse.json({ allowed: false }, { status: 500 });
  }
}
