import { X } from "lucide-react";

const defaultBook = {
  title: "",
  author: "",
  genre: "",
  status: "wishlist",
  totalPages: "",
  currentPage: "",
  rating: "",
  coverUrl: "",
  description: ""
};

const BookFormModal = ({ isOpen, onClose, onSubmit, form, setForm, editing }) => {
  if (!isOpen) return null;

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleClose = () => {
    setForm(defaultBook);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-8 backdrop-blur-sm">
      <div className="panel max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">{editing ? "Edit Book" : "Add New Book"}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Track your reading progress with detailed metadata.</p>
          </div>
          <button type="button" onClick={handleClose} className="rounded-2xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={onSubmit}
          className="grid gap-4 md:grid-cols-2"
        >
          <input className="input" name="title" placeholder="Book title" value={form.title} onChange={handleChange} required />
          <input className="input" name="author" placeholder="Author" value={form.author} onChange={handleChange} required />
          <input className="input" name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} required />
          <select className="input" name="status" value={form.status} onChange={handleChange}>
            <option value="wishlist">Wishlist</option>
            <option value="reading">Reading</option>
            <option value="completed">Completed</option>
            <option value="paused">Paused</option>
          </select>
          <input className="input" name="totalPages" type="number" min="0" placeholder="Total pages" value={form.totalPages} onChange={handleChange} />
          <input className="input" name="currentPage" type="number" min="0" placeholder="Current page" value={form.currentPage} onChange={handleChange} />
          <input className="input" name="rating" type="number" min="1" max="5" placeholder="Rating (1-5)" value={form.rating} onChange={handleChange} />
          <input className="input" name="coverUrl" placeholder="Open Library or Google Books cover URL" value={form.coverUrl} onChange={handleChange} />
          <textarea className="input md:col-span-2" rows="4" name="description" placeholder="Quick notes or summary" value={form.description} onChange={handleChange} />
          <div className="md:col-span-2 flex justify-end gap-3">
            <button type="button" className="button-secondary" onClick={handleClose}>Cancel</button>
            <button type="submit" className="button-primary">{editing ? "Save changes" : "Add book"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export { defaultBook };
export default BookFormModal;
