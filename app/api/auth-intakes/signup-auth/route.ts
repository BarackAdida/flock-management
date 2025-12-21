import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { usersTable } from "@/db/schema";
import { eq, desc, or } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { error } from "console";

//getting users data
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const email = searchParams.get("email")

        let query = db.select().from(usersTable);

        if(email) {
            query = query.where(eq(usersTable.email, email)) as any;
        }
        const users = await query.orderBy(desc(usersTable.createdAt));
        return NextResponse.json(users, {status: 200})
    } catch(error) {
        console.error("Error fetching users:", error)
        return NextResponse.json({error: "Failed to fetch users"}, {status: 500})
    }
}

//Signup => creating new user
export async function POST(request: NextRequest) {
  try {
    const { name, email, password, role } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Missing required details!" },
        { status: 400 }
      );
    }

    const conditions = [];
    if (email) conditions.push(eq(usersTable.email, email));
    if (name) conditions.push(eq(usersTable.name, name));

    let existinguser;

    if (conditions.length > 0) {
      [existinguser] = await db
        .select()
        .from(usersTable)
        .where(or(...conditions));
    }

    if (existinguser) {
      return NextResponse.json(
        { error: "User with this name or email already exists!" },
        { status: 409 }
      );
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
      return NextResponse.json(
        {
          error:
            "Password must have at least 8 characters, uppercase, lowercase, and number!",
        },
        { status: 400 }
      );
    }

    const hashedpassword = await bcrypt.hash(password, 10);

    const [newUser] = await db
      .insert(usersTable)
      .values({
        name,
        email,
        password: hashedpassword,
        role: role || "user",
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Failed to create user!" },
      { status: 500 }
    );
  }
}
