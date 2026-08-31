"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Kurz } from "@/lib/types";

type FormStatus = "idle" | "submitting" | "error";

interface FormValues {
  jmeno: string;
  email: string;
  telefon: string;
  poznamka: string;
  gdprSouhlas: boolean;
}

const EMPTY_VALUES: FormValues = {
  jmeno: "",
  email: "",
  telefon: "",
  poznamka: "",
  gdprSouhlas: false,
};

export function CourseRegistrationForm({ kurz }: { kurz: Kurz }) {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [poznamkaOtevrena, setPoznamkaOtevrena] = useState(false);

  function validateField(name: keyof FormValues, value: string | boolean): string | undefined {
    if (name === "jmeno" && typeof value === "string" && value.trim().length < 2) {
      return "Jméno musí mít alespoň 2 znaky";
    }
    if (name === "email" && typeof value === "string" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Zadejte platný e-mail";
    }
    if (
      name === "telefon" &&
      typeof value === "string" &&
      !/^(\+420\s?)?\d{3}\s?\d{3}\s?\d{3}$/.test(value.trim())
    ) {
      return "Formát: +420 XXX XXX XXX nebo 9 číslic";
    }
    return undefined;
  }

  function onBlur(name: keyof FormValues) {
    const error = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: error }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);

    const fieldErrors: Partial<Record<keyof FormValues, string>> = {
      jmeno: validateField("jmeno", values.jmeno),
      email: validateField("email", values.email),
      telefon: validateField("telefon", values.telefon),
    };
    setErrors(fieldErrors);
    if (Object.values(fieldErrors).some(Boolean) || !values.gdprSouhlas) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/prihlasky", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kurzId: kurz.id,
          jmeno: values.jmeno,
          email: values.email,
          telefon: values.telefon,
          poznamka: values.poznamka || null,
          gdprSouhlas: values.gdprSouhlas,
        }),
      });

      if (res.status === 409) {
        setServerError("Kurz je bohužel právě obsazený. Zkuste to prosím s jiným termínem.");
        setStatus("error");
        return;
      }
      if (!res.ok) throw new Error("request failed");

      router.push("/prihlaska/dekujeme");
    } catch {
      setServerError("Přihlášku se nepodařilo odeslat. Zkuste to prosím znovu.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Field
        label="Jméno a příjmení"
        name="jmeno"
        value={values.jmeno}
        onChange={(v) => setValues((s) => ({ ...s, jmeno: v }))}
        onBlur={() => onBlur("jmeno")}
        error={errors.jmeno}
        autoComplete="name"
      />
      <Field
        label="E-mail"
        name="email"
        type="email"
        value={values.email}
        onChange={(v) => setValues((s) => ({ ...s, email: v }))}
        onBlur={() => onBlur("email")}
        error={errors.email}
        autoComplete="email"
      />
      <Field
        label="Telefon"
        name="telefon"
        type="tel"
        placeholder="+420 777 123 456"
        value={values.telefon}
        onChange={(v) => setValues((s) => ({ ...s, telefon: v }))}
        onBlur={() => onBlur("telefon")}
        error={errors.telefon}
        autoComplete="tel"
      />

      {poznamkaOtevrena ? (
        <label className="text-[13.5px] text-text/68">
          Poznámka (volitelné)
          <textarea
            value={values.poznamka}
            onChange={(e) => setValues((s) => ({ ...s, poznamka: e.target.value }))}
            rows={3}
            className="mt-1.5 w-full rounded-xl border border-black/[.18] bg-surface px-4 py-3 text-[15px]"
          />
        </label>
      ) : (
        <button
          type="button"
          onClick={() => setPoznamkaOtevrena(true)}
          className="self-start text-[14px] text-primary underline underline-offset-4"
        >
          + Přidat poznámku
        </button>
      )}

      <label className="mt-1 flex items-start gap-2.5 text-[13.5px] text-text/68">
        <input
          type="checkbox"
          checked={values.gdprSouhlas}
          onChange={(e) => setValues((s) => ({ ...s, gdprSouhlas: e.target.checked }))}
          className="mt-0.5 h-[18px] w-[18px]"
        />
        Souhlasím se zpracováním osobních údajů za účelem vyřízení přihlášky.
      </label>

      {serverError && <p className="text-[13px] text-danger">{serverError}</p>}

      <button
        type="submit"
        disabled={status === "submitting" || !values.gdprSouhlas}
        className="mt-2 rounded-full bg-primary py-4 text-[15px] font-medium text-bg hover:bg-primary-hover disabled:opacity-50"
      >
        {status === "submitting" ? "Odesílám…" : "Dokončit přihlášení"}
      </button>
      <p className="text-center text-[12.5px] text-text/55">
        Potvrzení přihlášky vám přijde e-mailem do pár minut.
      </p>

      <div className="mt-2 flex flex-col gap-1.5 border-t border-black/[.08] pt-4 text-[12.5px] text-text/55">
        <p>· Platba převodem nebo na místě</p>
        <p>· Vaše data nikam neposíláme třetím stranám</p>
        <p>· Kontaktní e-mail: info@atelierjanouskova.cz</p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  type = "text",
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="text-[13.5px] text-text/68">
      {label}
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={`mt-1.5 w-full rounded-xl border bg-surface px-4 py-3 text-[15px] text-text ${
          error ? "border-danger" : "border-black/[.18]"
        }`}
      />
      {error && <span className="mt-1 block text-[13px] text-danger">{error}</span>}
    </label>
  );
}
