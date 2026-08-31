import { requireAdmin } from "@/lib/admin";
import { ulozitKurz, smazatKurz } from "../actions";

export default async function KurzFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const jeNovy = id === "novy";
  const { supabase, configured } = await requireAdmin();

  if (!configured) {
    return (
      <main className="mx-auto max-w-[600px] px-5 py-16">
        <p className="text-[15px] text-text/68">Supabase není nakonfigurovaný.</p>
      </main>
    );
  }

  const kurz = jeNovy
    ? null
    : (await supabase!.from("kurzy").select("*").eq("id", id).maybeSingle()).data;

  return (
    <main className="mx-auto max-w-[600px] px-5 py-10">
      <h1 className="font-display font-semibold text-[26px]">
        {jeNovy ? "Nový kurz" : "Upravit kurz"}
      </h1>

      <form action={ulozitKurz} className="mt-6 flex flex-col gap-3">
        {!jeNovy && <input type="hidden" name="id" value={id} />}

        <TextInput label="Slug (url)" name="slug" defaultValue={kurz?.slug} required />
        <TextInput label="Název" name="nazev" defaultValue={kurz?.nazev} required />

        <label className="text-[13.5px] text-text/68">
          Typ
          <select
            name="typ"
            defaultValue={kurz?.typ ?? "jednorazovy"}
            className="mt-1.5 w-full rounded-xl border border-black/[.18] bg-surface px-4 py-3 text-[15px]"
          >
            <option value="jednorazovy">Jednorázový</option>
            <option value="serie">Série</option>
          </select>
        </label>

        <TextInput
          label="Popisek typu (badge)"
          name="typLabel"
          defaultValue={kurz?.typ_label}
          required
        />
        <TextArea label="Krátký popis" name="popisKratky" defaultValue={kurz?.popis_kratky} />
        <TextArea label="Dlouhý popis" name="popisDlouhy" defaultValue={kurz?.popis_dlouhy} />

        <TextInput label="Termín (datum)" name="termin" type="date" defaultValue={kurz?.termin} />
        <TextInput label="Termín (text)" name="terminText" defaultValue={kurz?.termin_text} />
        <TextInput label="Délka" name="delka" defaultValue={kurz?.delka} />
        <TextInput label="Místo" name="misto" defaultValue={kurz?.misto} />

        <div className="grid grid-cols-3 gap-3">
          <TextInput label="Cena (Kč)" name="cena" type="number" defaultValue={kurz?.cena} />
          <TextInput
            label="Kapacita"
            name="kapacita"
            type="number"
            defaultValue={kurz?.kapacita}
          />
          <TextInput
            label="Obsazeno"
            name="obsazeno"
            type="number"
            defaultValue={kurz?.obsazeno ?? 0}
          />
        </div>

        <button
          type="submit"
          className="mt-3 rounded-full bg-primary py-3.5 text-[14.5px] font-medium text-bg"
        >
          Uložit
        </button>
      </form>

      {!jeNovy && (
        <form action={smazatKurz} className="mt-3">
          <input type="hidden" name="id" value={id} />
          <button
            type="submit"
            className="w-full rounded-full border border-danger py-3.5 text-[14.5px] font-medium text-danger"
          >
            Smazat kurz
          </button>
        </form>
      )}
    </main>
  );
}

function TextInput({
  label,
  name,
  defaultValue,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="text-[13.5px] text-text/68">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue ?? ""}
        className="mt-1.5 w-full rounded-xl border border-black/[.18] bg-surface px-4 py-3 text-[15px]"
      />
    </label>
  );
}

function TextArea({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
}) {
  return (
    <label className="text-[13.5px] text-text/68">
      {label}
      <textarea
        name={name}
        rows={3}
        defaultValue={defaultValue ?? ""}
        className="mt-1.5 w-full rounded-xl border border-black/[.18] bg-surface px-4 py-3 text-[15px]"
      />
    </label>
  );
}
