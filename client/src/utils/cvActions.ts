export async function downloadCvPdf(path: string, filename: string): Promise<void> {
  try {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const pdfBlob = blob.type === "application/pdf"
      ? blob
      : new Blob([blob], { type: "application/pdf" });
    const url = URL.createObjectURL(pdfBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  } catch (err) {
    console.error("[CV Download] fetch failed:", err);
    // Show a user-friendly alert instead of opening a broken file:// URL
    alert(
      `Le téléchargement a échoué.\n\nVérifiez que le fichier "${filename}" est bien présent dans le dossier public/pics/.`
    );
  }
}
