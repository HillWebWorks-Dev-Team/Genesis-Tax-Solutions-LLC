import { listAdminDocuments } from "@/lib/documents/store";
import {
  createDocumentAction,
  deleteDocumentAction,
  moveDocumentAction,
  updateDocumentAction,
} from "@/lib/documents/actions";

export default async function AdminDocumentsPage() {
  let documents: Awaited<ReturnType<typeof listAdminDocuments>> = [];
  let error = "";
  try {
    documents = await listAdminDocuments();
  } catch {
    error =
      "The document library needs the database. Public downloads still use the files already on the website.";
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl text-brand-navy">Forms & documents</h2>
        <p className="mt-2 max-w-3xl text-sm text-brand-slate">
          Upload a PDF, edit its title, publish or hide it, and change the order.
          Replacing a file keeps the same public download link.
        </p>
      </div>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}

      <form
        action={createDocumentAction}
        className="space-y-3 border border-brand-navy/10 bg-white p-5"
      >
        <h3 className="font-display text-2xl text-brand-navy">Add a document</h3>
        <input name="title" required placeholder="Title" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <input name="slug" placeholder="Link name, optional" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <input name="category" placeholder="Category" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <textarea name="description" rows={3} placeholder="Short description" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <input name="note" placeholder="Note shown to clients" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <input name="file" type="file" accept="application/pdf" className="block text-sm" />
        <label className="flex items-center gap-2 text-sm text-brand-navy">
          <input type="checkbox" name="published" />
          Publish now
        </label>
        <button type="submit" className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          Save document
        </button>
      </form>

      <div className="space-y-4">
        {documents.map((doc) => (
          <article key={doc.id} className="border border-brand-navy/10 bg-white p-5">
            <form action={updateDocumentAction} className="space-y-3">
              <input type="hidden" name="id" value={doc.id} />
              <p className="text-xs uppercase tracking-[0.14em] text-brand-navy/50">
                Public link: /forms/{doc.slug}/
              </p>
              <input name="title" defaultValue={doc.title} className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
              <input name="category" defaultValue={doc.category} className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
              <textarea name="description" rows={3} defaultValue={doc.description} className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
              <input name="note" defaultValue={doc.note} className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
              <input name="file" type="file" accept="application/pdf" className="block text-sm" />
              <label className="flex items-center gap-2 text-sm text-brand-navy">
                <input type="checkbox" name="published" defaultChecked={doc.published} />
                Published
              </label>
              <div className="flex flex-wrap gap-2">
                <button type="submit" className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  Save changes
                </button>
                <a
                  href={`/forms/${doc.slug}/?preview=1`}
                  className="border border-brand-navy/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-navy"
                >
                  Preview
                </a>
              </div>
            </form>
            <div className="mt-3 flex flex-wrap gap-2">
              <form action={moveDocumentAction}>
                <input type="hidden" name="id" value={doc.id} />
                <input type="hidden" name="direction" value="up" />
                <button type="submit" className="border border-brand-navy/20 px-3 py-2 text-xs uppercase tracking-[0.12em]">
                  Move up
                </button>
              </form>
              <form action={moveDocumentAction}>
                <input type="hidden" name="id" value={doc.id} />
                <input type="hidden" name="direction" value="down" />
                <button type="submit" className="border border-brand-navy/20 px-3 py-2 text-xs uppercase tracking-[0.12em]">
                  Move down
                </button>
              </form>
              <form action={deleteDocumentAction}>
                <input type="hidden" name="id" value={doc.id} />
                <button type="submit" className="border border-red-200 px-3 py-2 text-xs uppercase tracking-[0.12em] text-red-700">
                  Remove
                </button>
              </form>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
