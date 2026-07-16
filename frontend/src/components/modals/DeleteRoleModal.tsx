import { AlertTriangle, Trash2, X } from "lucide-react";

type Role = {
  id: string;
  title: string;
};

type Props = {
  role: Role | null;
  onClose: () => void;
  onDelete: () => void;
};

function DeleteRoleModal({
  role,
  onClose,
  onDelete,
}: Props) {
  if (!role) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-6 py-4">

          <div className="flex items-center gap-3">

            <div className="bg-red-100 p-2 rounded-full">
              <AlertTriangle
                className="text-red-600"
                size={22}
              />
            </div>

            <h2 className="text-xl font-bold">
              Delete Role
            </h2>

          </div>

          <button
            onClick={onClose}
            className="hover:bg-gray-100 p-2 rounded-full"
          >
            <X size={20} />
          </button>

        </div>

        {/* Body */}

        <div className="px-6 py-6">

          <p className="text-gray-700 mb-3">
            Are you sure you want to delete this role?
          </p>

          <div className="bg-gray-100 rounded-lg p-4">

            <p className="text-sm text-gray-500">
              Role ID
            </p>

            <p className="font-semibold mb-3">
              {role.id}
            </p>

            <p className="text-sm text-gray-500">
              Job Title
            </p>

            <p className="font-semibold">
              {role.title}
            </p>

          </div>

          <p className="text-red-600 text-sm mt-4">
            This action cannot be undone.
          </p>

        </div>

        {/* Footer */}

        <div className="border-t px-6 py-4 flex justify-end gap-3">

          <button
            onClick={onClose}
            className="border px-5 py-2 rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={onDelete}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
          >
            <Trash2 size={18} />
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default DeleteRoleModal;