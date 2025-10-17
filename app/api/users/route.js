import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import {NextRequest, NextResponse} from "next/server";

export async function POST(req) {
    const user=await currentUser();

    try{
    // Check if user Already Exist
    const users=await db.select().from(UsersTable)
    //@ts-ignore
    .where(eq(usersTable.email,user?.primaryEmailAddress?.emailAddress));
    // If Not Then Create New User
    if(users?.length==0) {
        const result=await db.insert(usersTable).values({
            //@ts-ignore
            name:user?.fullName,
            email:user?.primaryEmailAddress?.emailAddress,
            credits:10
        }).returning({ usersTable })
        return NextResponse.json(result[0]?.usersTable);
    
    }

    return NextResponse.json(users[0]);
    
    }
    catch(e) {
        return NextResponse.json(e);
    }

}