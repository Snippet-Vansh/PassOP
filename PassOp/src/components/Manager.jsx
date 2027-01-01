import { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import "react-toastify/dist/ReactToastify.css";

const Manager = () => {
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState(() => {
    try {
      const passwords = localStorage.getItem("passwords");
      const parsed = passwords ? JSON.parse(passwords) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const copyText = async (text) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        if (!document.execCommand("copy")) {
          throw new Error("Copy command failed");
        }
        document.body.removeChild(textarea);
      }
      toast("Copied to clipboard!", { position: "top-right", theme: "dark" });
    } catch {
      toast("Unable to copy to clipboard", { position: "top-right", theme: "dark" });
    }
  };

  const showPassword = () => {
    if (!passwordRef.current) return;
    passwordRef.current.type =
      passwordRef.current.type === "password" ? "text" : "password";
  };

  const savePassword = () => {
    if (
      form.site.length > 3 &&
      form.username.length > 3 &&
      form.password.length > 3
    ) {
      const newPassword = { ...form, id: uuidv4() };
      const updatedPasswords = [...passwordArray, newPassword];
      setPasswordArray(updatedPasswords);
      localStorage.setItem("passwords", JSON.stringify(updatedPasswords));
      setform({ site: "", username: "", password: "" });
      toast("Password saved!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } else {
      toast("Error: Password not saved!");
    }
  };

  const deletePassword = (id) => {
    console.log("Deleting password with id ", id);
    let c = confirm("Do you really want to delete this password?");
    if (c) {
      setPasswordArray(passwordArray.filter((item) => item.id !== id));
      localStorage.setItem(
        "passwords",
        JSON.stringify(passwordArray.filter((item) => item.id !== id)),
      );
      toast("Password Deleted!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };
  const editPassword = (id) => {
    console.log("Editing password with id ", id);
    setform(passwordArray.filter((i) => i.id === id)[0]);
    setPasswordArray(passwordArray.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        theme="light"
      />
      <div className="relative mycontainer py-10 md:py-14">
        <header className="mx-auto mb-8 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Secure vault</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Your passwords, <span className="text-indigo-600">organized.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-500">
            Save and manage account details in one clean, private workspace.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_16px_50px_-24px_rgba(15,23,42,0.25)] md:p-7">
          <h2 className="mb-5 text-lg font-bold text-slate-900">Add a password</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="md:col-span-2">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Website</span>
              <input value={form.site} onChange={handleChange} placeholder="https://example.com" type="url" name="site" id="site" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
            </label>
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">Username</span>
              <input value={form.username} onChange={handleChange} placeholder="name@example.com" type="text" name="username" id="username" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
            </label>
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
              <div className="relative">
                <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder="Enter a strong password" type="password" name="password" id="password" className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 pr-12 text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
                <button type="button" aria-label="Show or hide password" onClick={showPassword} className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-800">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
                    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                </button>
              </div>
            </label>
          </div>
          <button onClick={savePassword} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 active:scale-[0.99] md:w-auto">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2"><path d="M12 5v14M5 12h14" /></svg>
            Save password
          </button>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold text-indigo-600">Vault</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-950">Saved passwords</h2>
            </div>
            {passwordArray.length > 0 && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">
                {passwordArray.length} {passwordArray.length === 1 ? "item" : "items"}
              </span>
            )}
          </div>

          {passwordArray.length === 0 ? (
            <div className="grid min-h-52 place-items-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 text-center">
              <div>
                <div className="mx-auto grid size-12 place-items-center rounded-full bg-indigo-50 text-indigo-600">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
                </div>
                <p className="mt-3 font-bold text-slate-800">No passwords yet</p>
                <p className="mt-1 text-sm text-slate-500">Add your first account above.</p>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="hidden grid-cols-[1.4fr_1fr_1fr_96px] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-500 md:grid">
                <span>Website</span><span>Username</span><span>Password</span><span className="text-right">Actions</span>
              </div>
              <div className="divide-y divide-slate-100">
                {passwordArray.map((item) => (
                  <div key={item.id} className="grid gap-4 px-5 py-4 md:grid-cols-[1.4fr_1fr_1fr_96px] md:items-center">
                    <a href={item.site} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-2 font-semibold text-slate-800 hover:text-indigo-600">
                      <span className="truncate">{item.site}</span>
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0 fill-none stroke-current stroke-2"><path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" /></svg>
                    </a>
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <span className="truncate text-sm text-slate-600">{item.username}</span>
                      <button type="button" aria-label={`Copy username ${item.username}`} onClick={() => copyText(item.username)} className="grid size-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600">
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></svg>
                      </button>
                    </div>
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <span className="truncate font-mono text-sm text-slate-600">{item.password}</span>
                      <button type="button" aria-label="Copy password" onClick={() => copyText(item.password)} className="grid size-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600">
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></svg>
                      </button>
                    </div>
                    <div className="flex justify-end gap-1">
                      <button type="button" aria-label={`Edit ${item.site}`} onClick={() => editPassword(item.id)} className="grid size-9 place-items-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600">
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" /></svg>
                      </button>
                      <button type="button" aria-label={`Delete ${item.site}`} onClick={() => deletePassword(item.id)} className="grid size-9 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600">
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" /></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
};

export default Manager;
