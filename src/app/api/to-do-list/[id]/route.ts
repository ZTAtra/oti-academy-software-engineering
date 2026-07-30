import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';


// Helper type untuk Next.js App Router dynamic route params
interface RouteParams {
  params: Promise<{ id: string }>;
}


// ----------------------------------------------------------------------
// 1. GET: Mengambil detail 1 todo berdasarkan ID (Detail View)
// ----------------------------------------------------------------------
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { userId } = await auth();


    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Silakan login terlebih dahulu.' },
        { status: 401 }
      );
    }


    const { id } = await params;


    const todo = await prisma.todo.findFirst({
      where: {
        id,
        userId, // Memastikan data milik user yang sedang login
      },
    });


    if (!todo) {
      return NextResponse.json(
        { success: false, message: 'Kegiatan tidak ditemukan' },
        { status: 404 }
      );
    }


    return NextResponse.json(
      { success: true, data: todo },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil detail kegiatan' },
      { status: 500 }
    );
  }
}


// ----------------------------------------------------------------------
// 2. PUT / PATCH: Mengubah 1 todo berdasarkan ID di URL
// ----------------------------------------------------------------------
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { userId } = await auth();


    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }


    const { id } = await params;
    const body = await request.json();
    const { title, description, completed } = body;


    // Menjaga keamanan: updateMany dengan filter id & userId
    const updateResult = await prisma.todo.updateMany({
      where: {
        id,
        userId,
      },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(completed !== undefined && { completed }),
      },
    });


    if (updateResult.count === 0) {
      return NextResponse.json(
        { success: false, message: 'Kegiatan tidak ditemukan atau Anda tidak memiliki akses' },
        { status: 404 }
      );
    }


    // Ambil data terbaru untuk dikembalikan sebagai response
    const updatedTodo = await prisma.todo.findFirst({
      where: { id, userId },
    });


    return NextResponse.json(
      { success: true, data: updatedTodo, message: 'Kegiatan berhasil diperbarui' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Gagal memperbarui kegiatan' },
      { status: 500 }
    );
  }
}


// ----------------------------------------------------------------------
// 3. DELETE: Menghapus 1 todo berdasarkan ID di URL
// ----------------------------------------------------------------------
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { userId } = await auth();


    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }


    const { id } = await params;


    // Keamanan: Pastikan hanya pemilik yang bisa menghapus
    const deleteResult = await prisma.todo.deleteMany({
      where: {
        id,
        userId,
      },
    });


    if (deleteResult.count === 0) {
      return NextResponse.json(
        { success: false, message: 'Kegiatan tidak ditemukan atau Anda tidak memiliki akses' },
        { status: 404 }
      );
    }


    return NextResponse.json(
      { success: true, message: 'Kegiatan berhasil dihapus' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Gagal menghapus kegiatan' },
      { status: 500 }
    );
  }
}

