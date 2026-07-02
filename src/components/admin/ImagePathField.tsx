"use client";

import { useRef, useState, useTransition } from "react";
import { uploadImageAction } from "@/app/juhong-ops/actions/uploads";

type ImagePathFieldProps = {
  label: string;
  name: string;
  defaultValue?: string;
  error?: string;
};

export default function ImagePathField({
  label,
  name,
  defaultValue,
  error,
}: ImagePathFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [path, setPath] = useState(defaultValue || "");
  const [uploadError, setUploadError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleUpload() {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setUploadError("Choose an image file first.");
      return;
    }

    const formData = new FormData();
    formData.set("file", file);
    setUploadError("");

    startTransition(async () => {
      const result = await uploadImageAction(formData);
      if (result.path) {
        setPath(result.path);
        if (fileRef.current) {
          fileRef.current.value = "";
        }
      } else {
        setUploadError(result.error || "Upload failed.");
      }
    });
  }

  return (
    <div>
      <label className="block">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <input
          type="text"
          name={name}
          value={path}
          onChange={(event) => setPath(event.target.value)}
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-yellow-600 focus:outline-none focus:ring-1 focus:ring-yellow-600"
        />
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="block min-w-0 flex-1 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:text-sm file:font-medium file:text-gray-700"
        />
        <button
          type="button"
          onClick={handleUpload}
          disabled={isPending}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
        >
          {isPending ? "Uploading..." : "Upload"}
        </button>
      </div>
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
      {uploadError ? <span className="mt-1 block text-xs text-red-600">{uploadError}</span> : null}
    </div>
  );
}
