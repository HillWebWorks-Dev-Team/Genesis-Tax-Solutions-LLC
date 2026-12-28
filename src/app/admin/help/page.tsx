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
          newsletter links still open the right question. Under each month, save
          a question and answer to show on the Subscribe page. Website questions
          are emailed to gtsnewsletter@pm.me.
        </p>
      </section>
      <section>
        <h3 className="font-display text-2xl text-brand-navy">Newsletter</h3>
        <p className="mt-2">
          The permanent signup page is https://www.gtsnotarytax.com/newsletter/.
          Website signup still uses the existing Mailchimp audience. Ask Busta
          questions and answers on that page are edited under Ask Busta.
        </p>
      </section>
      <section>
        <h3 className="font-display text-2xl text-brand-navy">Google Analytics and Search Console</h3>
        <p className="mt-2">
          Open Visibility and paste the GA4 measurement ID and Search Console
          verification code from the GTS Google account. Then add
          https://www.gtsnotarytax.com/sitemap.xml in Search Console.
        </p>
      </section>
      <section>
        <h3 className="font-display text-2xl text-brand-navy">Appointments</h3>
        <p className="mt-2">
          Book Your Appointment opens the public Square booking page. Keep the
          Square booking link in Website. Appointments stay preferred, not
          required.
        </p>
      </section>
      <section>
        <h3 className="font-display text-2xl text-brand-navy">Service providers</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Domain registrar: Name.com. Domain expires January 2, 2030.</li>
          <li>DNS and website hosting: Vercel.</li>
          <li>Database: Supabase Postgres.</li>
          <li>Newsletter signup: Mailchimp.</li>
          <li>Office email: Proton Mail.</li>
          <li>Appointment booking: Square.</li>
        </ul>
      </section>
    </div>
  );
}
