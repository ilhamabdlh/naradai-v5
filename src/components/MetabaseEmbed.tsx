/**
 * Embed Metabase dashboard/question via iframe.
 * URL diambil dari env VITE_METABASE_EMBED_URL (public embed atau signed embed).
 * Pastikan di Metabase: Admin → Settings → Embedding allowed origins sudah include origin aplikasi ini.
 */
export function MetabaseEmbed() {
  const embedUrl = import.meta.env.VITE_METABASE_EMBED_URL;

  if (!embedUrl || embedUrl.trim() === "") {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-800">
        <p className="font-medium">Reports (Metabase) belum dikonfigurasi</p>
        <p className="mt-2 text-sm">
          Atur <code className="rounded bg-amber-100 px-1">VITE_METABASE_EMBED_URL</code> di file{" "}
          <code className="rounded bg-amber-100 px-1">.env</code> dengan URL embed dari Metabase (public link atau signed embed).
        </p>
        <p className="mt-3 text-sm text-amber-700">
          Di Metabase: buka dashboard/question → Sharing and Embedding → aktifkan public sharing atau gunakan static embed, lalu salin URL embed.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-slate-200 bg-white p-1 shadow-sm overflow-hidden">
        <iframe
          src={embedUrl}
          title="Metabase Reports"
          className="h-[calc(100vh-12rem)] w-full min-h-[480px] rounded-lg border-0 block"
          allow="fullscreen"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
    </div>
  );
}
