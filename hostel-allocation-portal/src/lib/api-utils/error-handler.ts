import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function withErrorHandler(
  handler: (request: Request, params: any) => Promise<NextResponse>
) {
  return async (request: Request, params: any): Promise<NextResponse> => {
    try {
      return await handler(request, params);
    } catch (error) {
      if (error instanceof ZodError) {
        return NextResponse.json({ error: error.issues }, { status: 400 });
      }
      console.error(error);
      return NextResponse.json(
        { error: "Something went wrong" },
        { status: 500 }
      );
    }
  };
}
