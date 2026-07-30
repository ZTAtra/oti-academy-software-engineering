import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';


// 1. GET: Mengambil daftar Todo milik user yang sedang login di Clerk
export async function GET() {
  try {
    const { userId } = await auth();


    // Cek apakah user sudah login di Clerk
    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Silakan login terlebih dahulu.' },
        { status: 401 }
      );
    }


    const todos = await prisma.todo.findMany({
      where: { userId }, // userId diisi otomatis oleh ID unik dari Clerk (misal: "user_23N...")
      orderBy: {
        createdAt: 'desc',
      },
    });


    return NextResponse.json(
      { success: true, data: todos },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil data kegiatan' },
      { status: 500 }
    );
  }
}


// 2. POST: Menambahkan Todo baru untuk user yang sedang login
export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();


    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Silakan login terlebih dahulu.' },
        { status: 401 }
      );
    }


    const body = await request.json();
    const { title, description } = body;


    if (!title) {
      return NextResponse.json(
        { success: false, message: 'Judul kegiatan wajib diisi' },
        { status: 400 }
      );
    }


    const newTodo = await prisma.todo.create({
      data: {
        title,
        description: description || null,
        completed: false,
        userId, // Simpan ID dari Clerk ke kolom userId di database Supabase
      },
    });


    return NextResponse.json(
      { success: true, data: newTodo, message: 'Kegiatan berhasil ditambahkan' },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Gagal menambahkan kegiatan' },
      { status: 500 }
    );
  }
}


// 3. PUT: Mengubah Todo milik user yang sedang login
export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();


    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }


    const body = await request.json();
    const { id, title, description, completed } = body;


    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID kegiatan dibutuhkan' },
        { status: 400 }
      );
    }


    // Hanya update jika ID todo cocok dan userId milik akun yang sedang login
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
        { success: false, message: 'Data tidak ditemukan atau Anda tidak memiliki akses' },
        { status: 404 }
      );
    }


    return NextResponse.json(
      { success: true, message: 'Kegiatan berhasil diperbarui' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Gagal memperbarui kegiatan' },
      { status: 500 }
    );
  }
}


// 4. DELETE: Menghapus Todo milik user yang sedang login
export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth();


    if (!userId) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }


    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');


    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID kegiatan dibutuhkan' },
        { status: 400 }
      );
    }


    // Hanya hapus jika ID todo cocok dan userId milik akun yang sedang login
    const deleteResult = await prisma.todo.deleteMany({
      where: {
        id,
        userId,
      },
    });


    if (deleteResult.count === 0) {
      return NextResponse.json(
        { success: false, message: 'Data tidak ditemukan atau Anda tidak memiliki akses' },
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

