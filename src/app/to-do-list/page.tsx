'use client';


import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Todo } from '@/types/todolist';


export default function ToDoListPage() {
  // Initial state diubah dari data dummy menjadi array kosong []
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);


  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);


  // 1. Fetch data dari API saat halaman pertama kali dibuka
  const fetchTodos = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/to-do-list');
      const result = await res.json();
      if (result.success) {
        setTodos(result.data);
      }
    } catch (error) {
      console.error('Gagal mengambil data:', error);
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    fetchTodos();
  }, []);


  // 2. Tambah / Update Todo via API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;


    if (editingId) {
      // Edit mode
      try {
        const res = await fetch(`/api/to-do-list/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, description }),
        });
        if (res.ok) {
          fetchTodos();
          handleCancelEdit();
        }
      } catch (error) {
        console.error('Gagal memperbarui kegiatan:', error);
      }
    } else {
      // Create mode
      try {
        const res = await fetch('/api/to-do-list', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, description }),
        });
        if (res.ok) {
          fetchTodos();
          setTitle('');
          setDescription('');
        }
      } catch (error) {
        console.error('Gagal menambahkan kegiatan:', error);
      }
    }
  };


  // 3. Toggle Centang / Selesai via API
  const toggleComplete = async (todo: Todo) => {
    try {
      const res = await fetch(`/api/to-do-list/${todo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      });
      if (res.ok) {
        fetchTodos();
      }
    } catch (error) {
      console.error('Gagal mengubah status:', error);
    }
  };


  // 4. Persiapan Edit
  const handleEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setTitle(todo.title);
    setDescription(todo.description || '');
  };


  // 5. Batal Edit
  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
  };


  // 6. Hapus Todo via API
  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/to-do-list/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchTodos();
        if (editingId === id) handleCancelEdit();
      }
    } catch (error) {
      console.error('Gagal menghapus kegiatan:', error);
    }
  };


  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col">
      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto px-8 pt-10 pb-16 flex-1">
        <div className="mb-8">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block mb-1">
            User-Owned Data
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-1">
            To-Do List
          </h1>
          <p className="text-slate-500 text-sm">
            Setiap user hanya dapat mengakses daftar kegiatannya sendiri.
          </p>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
         
          {/* Form Kiri */}
          <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-blue-600 text-[11px] font-bold uppercase tracking-wider block mb-1">
              {editingId ? 'EDIT MODE' : 'CREATE MODE'}
            </span>
            <h2 className="text-xl font-bold text-slate-900 mb-5">
              {editingId ? 'Edit Kegiatan' : 'Tambah Kegiatan'}
            </h2>


            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Judul Kegiatan
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Belajar Next.js CRUD"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  required
                />
              </div>


              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Deskripsi / Catatan Tambahan
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan rincian kegiatan..."
                  rows={4}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                />
              </div>


              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
                >
                  {editingId ? 'Simpan Perubahan' : 'Tambah Kegiatan'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-4 py-2.5 text-slate-600 hover:bg-slate-100 text-sm font-medium rounded-lg transition-colors"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>


          {/* List Kanan */}
          <div className="md:col-span-7">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-slate-900">
                Daftar Kegiatan
              </h2>
              <p className="text-slate-500 text-xs mt-0.5">
                Data diambil dari PostgreSQL.
              </p>
            </div>


            {/* Kondisi 1: Sedang Loading */}
            {isLoading ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center shadow-sm">
                <p className="text-slate-700 font-medium text-sm">Memuat kegiatan...</p>
                <p className="text-slate-400 text-xs mt-1">Mengambil data dari API.</p>
              </div>
            ) : todos.length === 0 ? (
              /* Kondisi 2: Data Kosong */
              <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center shadow-sm">
                <p className="text-slate-700 font-medium text-sm">Belum ada kegiatan.</p>
                <p className="text-slate-400 text-xs mt-1">Tambahkan kegiatan baru melalui form di sebelah kiri.</p>
              </div>
            ) : (
              /* Kondisi 3: Ada Data */
              <div className="space-y-3">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className={`bg-white p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                      todo.completed ? 'border-slate-200 opacity-70 bg-slate-50/50' : 'border-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start space-x-3.5 flex-1">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleComplete(todo)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <div className="flex-1">
                        <h3
                          className={`font-bold text-sm text-slate-900 ${
                            todo.completed ? 'line-through text-slate-400' : ''
                          }`}
                        >
                          {todo.title}
                        </h3>
                        {todo.description && (
                          <p
                            className={`text-xs mt-1 leading-relaxed ${
                              todo.completed ? 'line-through text-slate-400' : 'text-slate-500'
                            }`}
                          >
                            {todo.description}
                          </p>
                        )}
                      </div>
                    </div>


                    <div className="flex items-center space-x-2 text-xs font-medium">
                      <button
                        onClick={() => handleEdit(todo)}
                        className="text-slate-600 hover:text-blue-600 p-1 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(todo.id)}
                        className="text-slate-600 hover:text-red-600 p-1 transition-colors"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>


        </div>
      </main>
    </div>
  );
}

