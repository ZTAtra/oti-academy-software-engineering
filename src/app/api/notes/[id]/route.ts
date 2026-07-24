import { NextResponse } from "next/server";

const notes = [
    {
        id: 1,
        title: "Belajar Next.js",
        content: "Hari ini belajar route handlers.",
    },
    {
        id: 2,
        title: "Belajar API",
        content: "Membuat endpoint dummy untuk Notes.",
    },
];

type Params = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(_request: Request, { params }: Params) {
    const { id } = await params;
    const note = notes.find((note) => note.id === Number(id));
    if (!note) {
            return NextResponse.json(
            {
                message: "Note tidak ditemukan.",
            },
            {
                status: 404,
            }
        );
    }
    return NextResponse.json({
        message: "Detail note berhasil diambil.",
        data: note,
    });
}

export async function PATCH(request: Request, { params }: Params) {
    const { id } = await params;
    const body = await request.json();
    const note = notes.find((note) => note.id === Number(id));
    if (!note) {
    return NextResponse.json(
        {
            message: "Note tidak ditemukan.",
        },
        {
            status: 404,
        }
    );
}
const updatedNote = {
    ...note,
    title: body.title ?? note.title,
    content: body.content ?? note.content,
};

return NextResponse.json({
        message: "Note berhasil diupdate.",
        data: updatedNote,
    });
}

export async function DELETE(_request: Request, { params }: Params) {
    const { id } = await params;
    const note = notes.find((note) => note.id === Number(id));

if (!note) {
    return NextResponse.json(
            {
                message: "Note tidak ditemukan.",
            },
            {
                status: 404,
            }
        );
    }

    return NextResponse.json({
        message: "Note berhasil dihapus.",
        data: note,
    });
}