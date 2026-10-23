// Last line of defence: if the app itself crashes, say so plainly instead of showing nothing.
export default function Crashed() {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <h1 className="font-serif text-3xl text-ink">Something went wrong</h1>
      <p className="mt-3 text-ink2">
        The page could not be shown. Reloading usually fixes it. If it keeps happening, your browser may be
        out of date — try updating it, or use a recent version of Chrome or Firefox.
      </p>
      <button onClick={() => window.location.reload()} className="btn-primary mt-6">
        Reload
      </button>
    </div>
  );
}
