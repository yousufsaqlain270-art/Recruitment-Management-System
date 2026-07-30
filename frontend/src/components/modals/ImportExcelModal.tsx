import { useState } from "react";

type Props = {
  onClose: () => void;

  onImport: (file: File) => void;
};

function ImportExcelModal({
  onClose,
  onImport,
}: Props) {

  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);

  };

  const handleImport = () => {

  if (!selectedFile) return;

  onImport(selectedFile);

  onClose();

};

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl">

        {/* Header */}

        <div className="border-b px-8 py-5 flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-bold">
              Import Candidates
            </h2>

            <p className="text-gray-500 mt-1">
              Upload an Excel file to add multiple candidates.
            </p>

          </div>

          <button
            onClick={onClose}
            className="text-3xl hover:text-red-600"
          >
            ×
          </button>

        </div>

        <div className="p-8">

                      {/* Upload Area */}

          <div className="border-2 border-dashed border-blue-300 rounded-2xl p-10 text-center bg-slate-50">

            <div className="text-6xl mb-4">
              📄
            </div>

            <h3 className="text-xl font-semibold">
              Drag & Drop Excel File Here
            </h3>

            <p className="text-gray-500 mt-2">
              or browse from your computer
            </p>

            <div className="mt-6">

              <label className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg cursor-pointer transition">

                📂 Browse Excel File

                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  onChange={handleFileChange}
                />

              </label>

            </div>

          </div>

          {/* Selected File */}

          <div className="mt-6">

            <h3 className="text-lg font-semibold mb-3">
              Selected File
            </h3>

            <div className="border rounded-xl px-5 py-4 bg-gray-50">

              {selectedFile ? (

                <div className="flex justify-between items-center">

                  <div>

                    <p className="font-medium">
                      {selectedFile.name}
                    </p>

                    <p className="text-sm text-gray-500">

                      {(selectedFile.size / 1024).toFixed(2)} KB

                    </p>

                  </div>

                  <span className="text-green-600 font-semibold">
                    ✓ Ready to Import
                  </span>

                </div>

              ) : (

                <p className="text-gray-500">
                  No file selected.
                </p>

              )}

            </div>

          </div>

                    {/* Footer */}

          <div className="flex justify-between items-center mt-8 border-t pt-6">

            <div className="text-sm text-gray-500">

              Supported formats:
              <span className="font-medium">
                {" "}Excel (.xlsx, .xls) & CSV
              </span>

            </div>

            <div className="flex gap-4">

              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border rounded-lg hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={!selectedFile}
                onClick={handleImport}
                className={`px-6 py-3 rounded-lg text-white transition ${
                  selectedFile
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                📥 Import Candidates
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ImportExcelModal;