export default function AdminHelpPage() {
  return (
    <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-brand-slate">
      <div>
        <h2 className="font-display text-3xl text-brand-navy">How to update the website</h2>
        <p className="mt-2">
          These steps do not require coding. Sign in at /admin/ with the access code.
        </p>
      </div>
      <section>
        <h3 className="font-display text-2xl text-brand-navy">Forms and documents</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          <li>Open Documents.</li>
          <li>To replace a file, choose the new PDF and click Save changes. The public link stays the same.</li>
          <li>Edit the title, description, category, or note, then save.</li>
          <li>Use Move up and Move down to change the order on the Resources page.</li>
          <li>Uncheck Published to hide a document, or Remove to delete it.</li>
          <li>Preview opens the PDF. The public link can be copied into a newsletter.</li>
        </ol>
      </section>
      <section>
        <h3 className="font-display text-2xl text-brand-navy">Website text</h3>
        <p className="mt-2">
          Open Website to update announcements, office details, office hours, tax
          reminders, FAQs, referral notes, newsletter archive text, resource links,
          the Square booking link, and the unpublished Easy Advance notice.
        </p>
      </section>
      <section>
        <h3 className="font-display text-2xl text-brand-navy">Ask Busta</h3>
        <p className="mt-2">
          Open Ask Busta to edit a monthly question, the correct answer, the
          explanation, and the IRS link. Leave the issue name unchanged so old
          newsletter links still open the right question.
        </p>
      </section>
    </div>
  );
}
