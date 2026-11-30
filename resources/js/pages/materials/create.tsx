import { Head, Link, useForm } from "@inertiajs/react";
import { FormEvent, useRef, useState } from "react";

const ASSETS = {
  brandLogo: "#",
  menuIcon: "#",
  searchIcon: "#",
  messagesIcon: "#",
  dividerLine: "#",
  backArrow: "#",
  stepBadge: "#",
  sectionRule: "#",
  uploadIcon: "#",
  toggleCheck: "#",
  saveIcon: "#",
};

type MaterialFormData = {
  material_type: string;
  category: string;
  title: string;
  description: string;
  author_type: string;
  author: string;
  editor: string;
  edition: string;
  year: string;
  publisher: string;
  place: string;
  series: string;
  subject: string;
  isbn: string;
  program: string;
  pages: string;
  file: File | null;
  accession: string;
  call_number: string;
  location: string;
  shelf_number: string;
  status: string;
  is_borrowable: boolean;
};

type FieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  select?: boolean;
  options?: { value: string; label: string }[];
  type?: string;
  name: string;
  error?: string;
  className?: string;
};

function Field({
  label,
  placeholder,
  value,
  onChange,
  required,
  select,
  options = [],
  type = "text",
  name,
  error,
  className = "",
}: FieldProps) {
  return (
    <label className={`ils-field ${className}`}>
      <span>
        {label}
        {required && "*"}
      </span>
      {select ? (
        <select
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.length > 0 ? (
            options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))
          ) : (
            <>
              <option value="option_1">Option one</option>
              <option value="option_2">Option two</option>
              <option value="option_3">Option three</option>
            </>
          )}
        </select>
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
        />
      )}
      {error && <small className="ils-field-error">{error}</small>}
    </label>
  );
}

function SectionHeader({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="ils-section-header">
      <div className="ils-step">
        <img src={ASSETS.stepBadge} alt="" />
        <strong>{number}</strong>
      </div>
      <div className="ils-section-heading">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <img className="ils-section-rule" src={ASSETS.sectionRule} alt="" />
    </div>
  );
}

export default function CreateMaterial() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Material Tab");
  const [fileName, setFileName] = useState("Choose a file");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");

  const { data, setData, post, processing, errors, reset } =
    useForm<MaterialFormData>({
      material_type: "",
      category: "",
      title: "",
      description: "",
      author_type: "",
      author: "",
      editor: "",
      edition: "",
      year: "",
      publisher: "",
      place: "",
      series: "",
      subject: "",
      isbn: "",
      program: "",
      pages: "",
      file: null,
      accession: "",
      call_number: "",
      location: "",
      shelf_number: "",
      status: "",
      is_borrowable: true,
    });

  function showNotice(message: string, duration = 3000) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), duration);
  }

  function saveMaterial(event: FormEvent) {
    event.preventDefault();
    post("/materials", {
      forceFormData: true,
      onSuccess: () => showNotice("Material saved successfully"),
    });
  }

  function resetForm() {
    reset();
    if (fileRef.current) fileRef.current.value = "";
    setFileName("Choose a file");
    showNotice("Changes cleared", 2200);
  }

  return (
    <div className="ils-app-shell">
      <Head title="Add New Material" />


      <div className="ils-page">
        <header className="ils-topbar">
          <button
            className="ils-menu-button"
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <img src={ASSETS.menuIcon} alt="" />
          </button>
          <div className="ils-brand-copy">
            <span>Mary Our Help Library</span>
            <strong>Add New Material</strong>
          </div>
          <label className="ils-library-search">
            <img src={ASSETS.searchIcon} alt="" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search the library...."
              aria-label="Search the library"
            />
          </label>
          <img
            className="ils-messages"
            src={ASSETS.messagesIcon}
            alt="Unread messages"
          />
          <img
            className="ils-admin-divider"
            src={ASSETS.dividerLine}
            alt=""
          />
          <div className="ils-admin">
            <strong>Library Admin</strong>
            <span>Nov. 30, 2026</span>
          </div>
        </header>

        <main className="ils-main">
          <Link className="ils-back-link" href="/materials">
            <img src={ASSETS.backArrow} alt="" />
            Back to materials
          </Link>
          <h1>Add new material</h1>
          <p className="ils-intro">Create a complete catalog and copy record.</p>
          {search && (
            <p className="ils-search-feedback">
              Searching library for “{search}”
            </p>
          )}

          <form className="ils-form" onSubmit={saveMaterial}>
            <section className="ils-form-card">
              <SectionHeader
                number="1"
                title="Material classification"
                description="Select the material type and catalog category."
              />
              <div className="ils-form-grid ils-classification-grid">
                <Field
                  label="Material Type"
                  placeholder="Select material type"
                  required
                  select
                  name="material_type"
                  value={data.material_type}
                  onChange={(val) => setData("material_type", val)}
                  error={errors.material_type}
                />
                <Field
                  label="Category"
                  placeholder="e.g. College, Journal, Reference"
                  required
                  name="category"
                  value={data.category}
                  onChange={(val) => setData("category", val)}
                  error={errors.category}
                />
              </div>
            </section>

            <section className="ils-form-card">
              <SectionHeader
                number="2"
                title="Material details"
                description="Descriptive information about the material."
              />
              <div className="ils-form-grid ils-details-grid">
                <Field
                  className="ils-wide"
                  label="Title"
                  placeholder="Enter material title"
                  required
                  name="title"
                  value={data.title}
                  onChange={(val) => setData("title", val)}
                  error={errors.title}
                />
                <label className="ils-field ils-wide">
                  <span>Description</span>
                  <textarea
                    name="description"
                    value={data.description}
                    onChange={(e) => setData("description", e.target.value)}
                    placeholder="Physical or resource description"
                  />
                  {errors.description && (
                    <small className="ils-field-error">
                      {errors.description}
                    </small>
                  )}
                </label>
                <Field
                  label="Author type"
                  placeholder="Select author type"
                  required
                  select
                  name="author_type"
                  value={data.author_type}
                  onChange={(val) => setData("author_type", val)}
                  error={errors.author_type}
                />
                <Field
                  label="Author/Corporate creator"
                  placeholder="Surname, first name or organization"
                  name="author"
                  value={data.author}
                  onChange={(val) => setData("author", val)}
                  error={errors.author}
                />
                <Field
                  label="Editor"
                  placeholder="Editor name, if no author"
                  name="editor"
                  value={data.editor}
                  onChange={(val) => setData("editor", val)}
                  error={errors.editor}
                />
                <Field
                  label="Edition"
                  placeholder="e.g 3rd edition"
                  name="edition"
                  value={data.edition}
                  onChange={(val) => setData("edition", val)}
                  error={errors.edition}
                />
                <Field
                  label="Publication year"
                  placeholder="2026"
                  name="year"
                  value={data.year}
                  onChange={(val) => setData("year", val)}
                  error={errors.year}
                />
                <Field
                  label="Publication company"
                  placeholder="Publisher name"
                  name="publisher"
                  value={data.publisher}
                  onChange={(val) => setData("publisher", val)}
                  error={errors.publisher}
                />
                <Field
                  label="Place of publication"
                  placeholder="e.g. Cebu City"
                  name="place"
                  value={data.place}
                  onChange={(val) => setData("place", val)}
                  error={errors.place}
                />
                <Field
                  label="Series"
                  placeholder="Series title"
                  name="series"
                  value={data.series}
                  onChange={(val) => setData("series", val)}
                  error={errors.series}
                />
                <Field
                  className="ils-wide"
                  label="Subject"
                  placeholder="Separate multiple subjects with commas"
                  name="subject"
                  value={data.subject}
                  onChange={(val) => setData("subject", val)}
                  error={errors.subject}
                />
                <Field
                  label="ISBN"
                  placeholder="978-971-0000-00-0"
                  name="isbn"
                  value={data.isbn}
                  onChange={(val) => setData("isbn", val)}
                  error={errors.isbn}
                />
                <Field
                  label="Program"
                  placeholder="Select program"
                  select
                  name="program"
                  value={data.program}
                  onChange={(val) => setData("program", val)}
                  error={errors.program}
                />
                <Field
                  label="Number of Pages"
                  placeholder="0"
                  type="number"
                  name="pages"
                  value={data.pages}
                  onChange={(val) => setData("pages", val)}
                  error={errors.pages}
                />
                <label className="ils-field">
                  <span>File upload</span>
                  <input
                    ref={fileRef}
                    className="ils-visually-hidden"
                    type="file"
                    name="file"
                    onChange={(e) => {
                      const selected = e.target.files?.[0] ?? null;
                      setData("file", selected);
                      setFileName(selected?.name || "Choose a file");
                    }}
                  />
                  <button
                    className="ils-file-button"
                    type="button"
                    onClick={() => fileRef.current?.click()}
                  >
                    <img src={ASSETS.uploadIcon} alt="" />
                    <span>{fileName}</span>
                  </button>
                  {errors.file && (
                    <small className="ils-field-error">{errors.file}</small>
                  )}
                </label>
              </div>
            </section>

            <section className="ils-form-card">
              <SectionHeader
                number="3"
                title="Material Status"
                description="Where the item is kept and how it may be used."
              />
              <div className="ils-form-grid ils-status-grid">
                <Field
                  label="Accession number"
                  placeholder="MOH-2026-0001"
                  required
                  name="accession"
                  value={data.accession}
                  onChange={(val) => setData("accession", val)}
                  error={errors.accession}
                />
                <Field
                  label="Call number"
                  placeholder="e.g. TX652 .R49 2026"
                  required
                  name="call_number"
                  value={data.call_number}
                  onChange={(val) => setData("call_number", val)}
                  error={errors.call_number}
                />
                <Field
                  label="Location"
                  placeholder="Select location"
                  required
                  select
                  name="location"
                  value={data.location}
                  onChange={(val) => setData("location", val)}
                  error={errors.location}
                />
                <Field
                  label="Shelf number"
                  placeholder="e.g. C-04"
                  required
                  name="shelf_number"
                  value={data.shelf_number}
                  onChange={(val) => setData("shelf_number", val)}
                  error={errors.shelf_number}
                />
                <Field
                  label="Status"
                  placeholder="Select status"
                  required
                  select
                  name="status"
                  value={data.status}
                  onChange={(val) => setData("status", val)}
                  error={errors.status}
                />
              </div>
              <div className="ils-borrow-row">
                <div>
                  <strong>Is borrowable</strong>
                  <span>Allow this item to leave the library.</span>
                </div>
                <button
                  className={`ils-toggle ${data.is_borrowable ? "on" : ""}`}
                  type="button"
                  role="switch"
                  aria-checked={data.is_borrowable}
                  onClick={() => setData("is_borrowable", !data.is_borrowable)}
                >
                  {data.is_borrowable && (
                    <img src={ASSETS.toggleCheck} alt="" />
                  )}
                  {!data.is_borrowable && <i />}
                </button>
              </div>
            </section>

            <div className="ils-actions">
              <button
                className="ils-cancel"
                type="button"
                onClick={resetForm}
                disabled={processing}
              >
                Cancel
              </button>
              <button
                className="ils-save"
                type="submit"
                disabled={processing}
              >
                <img src={ASSETS.saveIcon} alt="" />
                {processing ? "Saving..." : "Save material"}
              </button>
            </div>
          </form>
        </main>
      </div>

      {menuOpen && (
        <button
          className="ils-scrim"
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
      {notice && (
        <div className="ils-toast" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}
