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
    }
  );

  const [errors, setErrors] = useState({
    title: "",
    client: "",
    recruiter: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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

    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-6 py-4">

          <h2 className="text-2xl font-bold">
            {isEdit ? "Edit Role" : "Add New Role"}
          </h2>

          <button
            onClick={onClose}
            className="hover:bg-gray-100 p-2 rounded-full"
          >
            <X size={22} />
          </button>

        </div>

        {/* Body */}

        <div className="p-6">

          <div className="grid grid-cols-2 gap-5">

            {/* Job Title */}

            <div>
              <label className="font-medium">
                Job Title *
              </label>

              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />

              {errors.title && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.title}
                </p>
              )}
            </div>

            {/* Client */}

            <div>
              <label className="font-medium">
                Client Name *
              </label>

              <input
                name="client"
                value={formData.client}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />

              {errors.client && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.client}
                </p>
              )}
            </div>

            {/* Recruiter */}

            <div>
              <label className="font-medium">
                Recruiter *
              </label>

              <input
                name="recruiter"
                value={formData.recruiter}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />

              {errors.recruiter && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.recruiter}
                </p>
              )}
            </div>

            {/* Hiring Manager */}

            <div>
              <label className="font-medium">
                Hiring Manager
              </label>

              <input
                name="hiringManager"
                value={formData.hiringManager}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />
            </div>

            {/* Experience */}

            <div>
              <label className="font-medium">
                Experience
              </label>

              <input
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="3-5 Years"
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />
            </div>

            {/* Budget */}

            <div>
              <label className="font-medium">
                Budget
              </label>

              <input
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                placeholder="18 LPA"
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />
            </div>

            {/* Location */}

            <div>
              <label className="font-medium">
                Location
              </label>

              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              />
            </div>

            {/* Status */}

            <div>
              <label className="font-medium">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 mt-1"
              >
                <option>Open</option>
                <option>Hold</option>
                <option>Closed</option>
              </select>
            </div>

          </div>

          {/* Job Description */}

          <div className="mt-5">

            <label className="font-medium">
              Job Description
            </label>

            <textarea
              name="jobDescription"
              value={formData.jobDescription}
              onChange={handleChange}
              rows={6}
              className="w-full border rounded-lg px-4 py-3 mt-1"
            />

          </div>

        </div>

        {/* Footer */}

        <div className="flex justify-end gap-3 border-t px-6 py-4">

          <button
            onClick={onClose}
            className="px-5 py-2 border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            {isEdit ? "Update Role" : "Save Role"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddRoleModal;