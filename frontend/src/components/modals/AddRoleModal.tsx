import { useState } from "react";
import { X } from "lucide-react";

type RoleData = {
  title: string;
  client: string;
  recruiter: string;
  hiringManager: string;
  experience: string;
  budget: string;
  location: string;
  status: string;
  jobDescription: string;

  jdFile?: string;
  jdFileName?: string;
};

type Props = {
  onClose: () => void;
  onSave: (role: RoleData) => void;
  initialData?: RoleData;
  isEdit?: boolean;
};

function AddRoleModal({
  onClose,
  onSave,
  initialData,
  isEdit = false,
}: Props) {
  const [formData, setFormData] = useState<RoleData>(
    initialData || {
      title: "",
      client: "",
      recruiter: "",
      hiringManager: "",
      experience: "",
      budget: "",
      location: "",
      status: "Open",
      jobDescription: "",
      jdFile: "",
      jdFileName: "",
    }
  );

  const [errors, setErrors] = useState({
    title: "",
    client: "",
    recruiter: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setFormData({
        ...formData,
        jdFile: reader.result as string,
        jdFileName: file.name,
      });
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const newErrors = {
      title: "",
      client: "",
      recruiter: "",
    };

    let valid = true;

    if (!formData.title.trim()) {
      newErrors.title = "Job Title is required";
      valid = false;
    }

    if (!formData.client.trim()) {
      newErrors.client = "Client Name is required";
      valid = false;
    }

    if (!formData.recruiter.trim()) {
      newErrors.recruiter = "Recruiter is required";
      valid = false;
    }

    setErrors(newErrors);

    if (!valid) return;
    console.log("Modal Save", formData);
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl">

        <div className="flex justify-between items-center border-b px-6 py-4">
          <h2 className="text-2xl font-bold">
            {isEdit ? "Edit Role" : "Add New Role"}
          </h2>

          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="p-6 grid grid-cols-2 gap-5">

          <input
            name="title"
            placeholder="Job Title"
            value={formData.title}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="client"
            placeholder="Client"
            value={formData.client}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="recruiter"
            placeholder="Recruiter"
            value={formData.recruiter}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="hiringManager"
            placeholder="Hiring Manager"
            value={formData.hiringManager}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="experience"
            placeholder="Experience"
            value={formData.experience}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="budget"
            placeholder="Budget"
            value={formData.budget}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <input
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          >
            <option>Open</option>
            <option>Hold</option>
            <option>Closed</option>
          </select>

          <div className="col-span-2">
            <textarea
              name="jobDescription"
              rows={6}
              placeholder="Job Description"
              value={formData.jobDescription}
              onChange={handleChange}
              className="border rounded-lg w-full px-4 py-2"
            />
          </div>

          <div className="col-span-2">
            <label className="font-medium"></label>

            <label className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">
  Upload JD

  <input
    type="file"
    accept=".pdf,.doc,.docx"
    onChange={handleFile}
    className="hidden"
  />
</label>

            {formData.jdFileName && (
              <p className="text-green-600 mt-2">
                {formData.jdFileName}
              </p>
            )}
          </div>

        </div>

        <div className="border-t p-5 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="border px-5 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Save Role
          </button>

        </div>

      </div>
    </div>
  );
}

export default AddRoleModal;