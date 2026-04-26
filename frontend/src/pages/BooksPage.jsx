import { Plus, Search, SquarePen, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../api/client";
import BookFormModal, { defaultBook } from "../components/ui/BookFormModal";
import BookCover from "../components/ui/BookCover";
import EmptyState from "../components/ui/EmptyState";
import ProgressBar from "../components/ui/ProgressBar";
import { percentage } from "../utils/formatters";

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "", genre: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(defaultBook);
  const [editingId, setEditingId] = useState(null);

  const fetchBooks = async () => {
    const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
    const { data } = await api.get("/books", { params });
    setBooks(data.books);
  };

  useEffect(() => {
    fetchBooks();
  }, [filters.search, filters.status, filters.genre]);

  const genres = useMemo(() => [...new Set(books.map((book) => book.genre))], [books]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      totalPages: Number(form.totalPages || 0),
      currentPage: Number(form.currentPage || 0),
      rating: form.rating ? Number(form.rating) : null
    };

    if (editingId) {
      await api.put(`/books/${editingId}`, payload);
    } else {
      await api.post("/books", payload);
    }

    setIsModalOpen(false);
    setForm(defaultBook);
    setEditingId(null);
    fetchBooks();
  };

  const handleEdit = (book) => {
    setForm({
      title: book.title,
      author: book.author,
      genre: book.genre,
      status: book.status,
      totalPages: book.totalPages,
      currentPage: book.currentPage,
      rating: book.rating || "",
      coverUrl: book.coverUrl || "",
      description: book.description || ""
    });
    setEditingId(book.id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    await api.delete(`/books/${id}`);
    fetchBooks();
  };

  const updateProgress = async (id, currentPage) => {
    await api.patch(`/books/${id}/progress`, { currentPage });
    fetchBooks();
  };

  return (
    <div className="space-y-6">
      <div className="panel flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h3 className="text-xl font-semibold">My Books</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Search, filter, edit, and update reading progress from one place.</p>
        </div>
        <button type="button" className="button-primary gap-2" onClick={() => { setEditingId(null); setForm(defaultBook); setIsModalOpen(true); }}>
          <Plus size={16} />
          Add Book
        </button>
      </div>

      <div className="panel grid gap-4 lg:grid-cols-4">
        <div className="relative lg:col-span-2">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
          <input
            className="input pl-11"
            placeholder="Search by title, author, or genre"
            value={filters.search}
            onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
          />
        </div>
        <select className="input" value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}>
          <option value="">All statuses</option>
          <option value="wishlist">Wishlist</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
          <option value="paused">Paused</option>
        </select>
        <select className="input" value={filters.genre} onChange={(event) => setFilters((current) => ({ ...current, genre: event.target.value }))}>
          <option value="">All genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>

      {books.length ? (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {books.map((book) => {
            const progress = percentage(book.currentPage, book.totalPages);
            return (
              <div key={book.id} className="panel flex flex-col">
                <div className="flex items-start gap-4">
                  <BookCover book={book} className="h-32 w-24 rounded-2xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-semibold">{book.title}</h4>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{book.author}</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize dark:bg-slate-800">{book.status}</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{book.genre}</p>
                    {book.description ? <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{book.description}</p> : null}
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <ProgressBar value={progress} label={`${book.currentPage}/${book.totalPages || 0} pages`} />
                  <input
                    className="input"
                    type="range"
                    min="0"
                    max={book.totalPages || 100}
                    value={Math.min(book.currentPage, book.totalPages || 100)}
                    onChange={(event) => updateProgress(book.id, event.target.value)}
                  />
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <button type="button" className="button-secondary flex-1 gap-2" onClick={() => handleEdit(book)}>
                    <SquarePen size={16} />
                    Edit
                  </button>
                  <button type="button" className="button-secondary flex-1 gap-2 text-rose-500 dark:text-rose-300" onClick={() => handleDelete(book.id)}>
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState title="No books found" description="Add your first book or broaden the current filters to see more of your library." />
      )}

      <BookFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        form={form}
        setForm={setForm}
        editing={Boolean(editingId)}
      />
    </div>
  );
};

export default BooksPage;
