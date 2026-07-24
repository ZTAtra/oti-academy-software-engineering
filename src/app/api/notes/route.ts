import { NextResponse } from "next/server";

const notes = [
    {
        id: 1,
        title: "Belajar Next.js",
        content: "Hari ini belajar Next.js",
    },
    {
        id: 2,
        title: "Belajar API",
        content: "Membuat endpoint dummy untuk notes",
    },
];

export async function GET() {
    return NextResponse.json({
        message: "Notes berhasil diambil.",
        data: notes,
    });
}

export async function POST(request: Request){
    const body = await request.json();

    if(!body.title){
        return NextResponse.json({
            message: "Title tidak boleh kosong.",
        }, { status: 400 });
    }


    const newNote = {
        id: Date.now(),
        title: body.title,
        content: body.content ?? "",
    };

    return NextResponse.json(
    {
        message: "Note berhasil dibuat.",
        data: newNote,
    },
    {
        status: 201,
        }
    );
}
