import { saveAskBustaIssueAction } from "@/lib/ask-busta/actions";
import {
  resetAskBustaMemoryAction,
  saveAskBustaMemoryAction,
} from "@/lib/ask-busta/chat-actions";
import { getAskBustaMemory } from "@/lib/ask-busta/memory";
import { listAskBustaIssues } from "@/lib/ask-busta/store";

export default async function AdminAskBustaPage() {
  const issues = await listAskBustaIssues();
  const memory = await getAskBustaMemory();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl text-brand-navy">Ask Busta</h2>
        <p className="mt-2 max-w-3xl text-sm text-brand-slate">
          Edit each monthly question. Newsletter links keep working as long as the
          issue name stays the same, for example 2027-01.
        </p>
      </div>

      <form action={saveAskBustaMemoryAction} className="space-y-3 border border-brand-navy/10 bg-white p-5">
        <h3 className="font-display text-2xl text-brand-navy">Busta memory</h3>
        <p className="text-sm text-brand-slate">
          This is the business knowledge Busta uses to answer website questions.
          Update it when office details, services, or seasonal products change.
          Do not paste passwords or API keys here.
        </p>
        <textarea
          name="memory"
          rows={16}
          defaultValue={memory}
          className="w-full border border-brand-navy/15 px-3 py-2 text-sm"
        />
        <button type="submit" className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          Save memory
        </button>
      </form>
      <form action={resetAskBustaMemoryAction}>
        <button type="submit" className="border border-brand-navy/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-navy">
          Reset memory to the starter knowledge
        </button>
      </form>

      {issues.map((issue) => (
        <form
          key={issue.issueKey}
          action={saveAskBustaIssueAction}
          className="space-y-3 border border-brand-navy/10 bg-white p-5"
        >
          <input type="hidden" name="issueKey" value={issue.issueKey} />
          <p className="text-sm font-medium text-brand-navy">
            {issue.month} · /ask-busta/?issue={issue.issueKey}
          </p>
          <textarea name="question" rows={2} defaultValue={issue.question} className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
          <select name="correctAnswer" defaultValue={issue.correctAnswer} className="w-full border border-brand-navy/15 px-3 py-2 text-sm">
            <option value="fact">Fact</option>
            <option value="fiction">Fiction</option>
          </select>
          <textarea name="explanation" rows={3} defaultValue={issue.explanation} className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
          <input name="irsUrl" defaultValue={issue.irsUrl} className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
          <label className="flex items-center gap-2 text-sm text-brand-navy">
            <input type="checkbox" name="published" defaultChecked={issue.published} />
            Published
          </label>
          <button type="submit" className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
            Save question
          </button>
        </form>
      ))}

      <form action={saveAskBustaIssueAction} className="space-y-3 border border-brand-navy/10 bg-white p-5">
        <h3 className="font-display text-2xl text-brand-navy">Add an issue</h3>
        <input name="issueKey" required placeholder="2028-01" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <textarea name="question" required rows={2} placeholder="Question" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <select name="correctAnswer" defaultValue="fact" className="w-full border border-brand-navy/15 px-3 py-2 text-sm">
          <option value="fact">Fact</option>
          <option value="fiction">Fiction</option>
        </select>
        <textarea name="explanation" required rows={3} placeholder="Explanation" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <input name="irsUrl" placeholder="IRS link" className="w-full border border-brand-navy/15 px-3 py-2 text-sm" />
        <label className="flex items-center gap-2 text-sm text-brand-navy">
          <input type="checkbox" name="published" defaultChecked />
          Published
        </label>
        <button type="submit" className="bg-brand-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          Add issue
        </button>
      </form>
    </div>
  );
}
