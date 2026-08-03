import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

export async function POST(request: Request) {
  try {
    const { tag, path, secret } = await request.json();

    // Verify secret (you should set this in your environment variables)
    if (secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json(
        { message: "Invalid secret" },
        { status: 401 }
      );
    }

    // Revalidate by tag
    if (tag) {
      revalidateTag(tag, 'page');
      
      return NextResponse.json(
        { message: `Revalidated tag: ${tag}` },
        { status: 200 }
      );
    }

    // Revalidate by path
    if (path) {
      revalidatePath(path, 'page');
      
      return NextResponse.json(
        { message: `Revalidated path: ${path}` },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: "Please provide tag or path to revalidate" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Revalidation error:", error);
    return NextResponse.json(
      { message: "Revalidation failed" },
      { status: 500 }
    );
  }
}
