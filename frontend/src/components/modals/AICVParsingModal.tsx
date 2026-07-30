import { useState } from "react";

type Props = {
  onClose: () => void;
};

function AICVParsingModal({
  onClose,
}: Props) {

  const [provider, setProvider] =
    useState("Gemini");

  const [apiKey, setApiKey] =
    useState(
      localStorage.getItem("ATS_AI_KEY") || ""
    );

  const [source, setSource] =
    useState("");

  const [recruiter, setRecruiter] =
    useState("");

  const [skipDuplicates, setSkipDuplicates] =
    useState(true);

  const [files, setFiles] =
    useState<File[]>([]);

  const handleBrowse = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const selected = Array.from(
      e.target.files || []
    );

    if (selected.length > 50) {

      alert(
        "Maximum upload limit is 50 resumes."
      );

      return;

    }

    setFiles(selected);

  };

  const handleParse = () => {

    if (!apiKey.trim()) {

      alert("Please enter API Key.");

      return;

    }

    if (files.length === 0) {

      alert("Please upload resumes.");

      return;

    }

    localStorage.setItem(
      "ATS_AI_KEY",
      apiKey
    );

    alert(
      "Backend connection will be added in V2."
    );

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-5">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl">

        {/* Header */}

        <div className="border-b px-8 py-5 flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-bold">

              🤖 AI CV Parsing

            </h2>

            <p className="text-gray-500 mt-1">

              Upload resumes and extract candidate details using AI.

            </p>

          </div>

          <button

            onClick={onClose}

            className="text-3xl hover:text-red-600"

          >

            ×

          </button>

        </div>

        <div className="p-8 max-h-[75vh] overflow-y-auto">

          {/* Upload Area */}

          <div className="border-2 border-dashed border-blue-300 rounded-2xl p-10 text-center bg-slate-50">

            <div className="text-6xl mb-4">

              📄

            </div>

            <h3 className="text-xl font-semibold">

              Drag & Drop Resume Files Here

            </h3>

            <p className="text-gray-500 mt-2">

              PDF • DOC • DOCX

            </p>

            <p className="text-sm text-red-500 mt-2">

              Maximum 50 Resume Files

            </p>

            <div className="mt-6">

              <label className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg cursor-pointer">

                📂 Browse Resume Files

                <input

                  type="file"

                  multiple

                  accept=".pdf,.doc,.docx"

                  className="hidden"

                  onChange={handleBrowse}

                />

              </label>

            </div>

          </div>

                    {/* Selected Files */}

          <div className="mt-8">

            <h3 className="text-lg font-semibold mb-3">

              Selected Resume Files

            </h3>

            <div className="border rounded-xl bg-gray-50 max-h-56 overflow-y-auto">

              {files.length === 0 ? (

                <div className="text-center py-10 text-gray-500">

                  No resume files selected.

                </div>

              ) : (

                files.map((file, index) => (

                  <div
                    key={index}
                    className="flex justify-between items-center border-b last:border-0 px-5 py-3"
                  >

                    <div>

                      <p className="font-medium">

                        📄 {file.name}

                      </p>

                      <p className="text-sm text-gray-500">

                        {(file.size / 1024).toFixed(2)} KB

                      </p>

                    </div>

                    <span className="text-green-600 font-semibold">

                      ✓ Ready

                    </span>

                  </div>

                ))

              )}

            </div>

          </div>

          {/* AI Configuration */}

          <div className="mt-8">

            <h3 className="text-lg font-semibold mb-4">

              AI Configuration

            </h3>

            <div className="grid grid-cols-2 gap-5">

              {/* AI Provider */}

              <div>

                <label className="block font-medium mb-2">

                  AI Provider

                </label>

                <select
                  value={provider}
                  onChange={(e) =>
                    setProvider(e.target.value)
                  }
                  className="w-full border rounded-lg px-4 py-2"
                >

                  <option>Gemini</option>

                  <option>OpenAI</option>

                  <option>Anthropic (Claude)</option>

                  <option>Azure OpenAI</option>

                </select>

              </div>

              {/* Source */}

              <div>

                <label className="block font-medium mb-2">

                  Source

                </label>

                <input
                  value={source}
                  onChange={(e) =>
                    setSource(e.target.value)
                  }
                  placeholder="Example : LinkedIn"
                  className="w-full border rounded-lg px-4 py-2"
                />

              </div>

              {/* API Key */}

              <div className="col-span-2">

                <label className="block font-medium mb-2">

                  API Key

                </label>

                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) =>
                    setApiKey(e.target.value)
                  }
                  placeholder={`Paste your ${provider} API Key`}
                  className="w-full border rounded-lg px-4 py-2"
                />

                <p className="text-sm text-gray-500 mt-2">

                  Your API key is stored only in your browser for convenience.

                </p>

              </div>

              {/* Recruiter */}

              <div>

                <label className="block font-medium mb-2">

                  Recruiter

                </label>

                <input
                  value={recruiter}
                  onChange={(e) =>
                    setRecruiter(e.target.value)
                  }
                  placeholder="Example : SY"
                  className="w-full border rounded-lg px-4 py-2"
                />

              </div>

              {/* Skip Duplicate */}

              <div className="flex items-end">

                <label className="flex items-center gap-3 cursor-pointer">

                  <input
                    type="checkbox"
                    checked={skipDuplicates}
                    onChange={(e) =>
                      setSkipDuplicates(e.target.checked)
                    }
                  />

                  <span>

                    Skip Duplicate Candidates

                  </span>

                </label>

              </div>

            </div>

          </div>

          {/* Parse Button */}

          <div className="mt-8">

            <button

              onClick={handleParse}

              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl text-lg font-semibold shadow-md transition"

            >

              🤖 Parse {files.length} Resume{files.length !== 1 ? "s" : ""}

            </button>

          </div>

          {/* Footer */}

          <div className="flex justify-end gap-4 mt-8 border-t pt-6">

            <button

              onClick={onClose}

              className="px-6 py-3 border rounded-lg hover:bg-gray-100 transition"

            >

              Cancel

            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default AICVParsingModal;