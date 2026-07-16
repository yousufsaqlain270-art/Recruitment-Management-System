import { CheckCircle, AlertCircle, Info, X } from "lucide-react";

type ToastType =
  | "success"
  | "error"
  | "info"
  | "warning";

type Props = {
  open: boolean;
  type: ToastType;
  title: string;
  message?: string;
  onClose: () => void;
};

function Toast({
  open,
  type,
  title,
  message,
  onClose,
}: Props) {

  if (!open) return null;

  const styles = {
    success:
      "bg-green-50 border-green-500 text-green-700",

    error:
      "bg-red-50 border-red-500 text-red-700",

    info:
      "bg-blue-50 border-blue-500 text-blue-700",

    warning:
      "bg-yellow-50 border-yellow-500 text-yellow-700",
  };

  const icons = {
    success: <CheckCircle size={24} />,
    error: <AlertCircle size={24} />,
    info: <Info size={24} />,
    warning: <AlertCircle size={24} />,
  };

  return (

    <div className="fixed top-6 right-6 z-[9999] animate-[slideIn_.25s_ease]">

      <div
        className={`min-w-[360px] max-w-md border-l-4 rounded-xl shadow-xl p-5 ${styles[type]}`}
      >

        <div className="flex justify-between">

          <div className="flex gap-3">

            {icons[type]}

            <div>

              <h3 className="font-bold text-lg">
                {title}
              </h3>

              {message && (

                <p className="text-sm mt-1">

                  {message}

                </p>

              )}

            </div>

          </div>

          <button
            onClick={onClose}
            className="opacity-60 hover:opacity-100"
          >
            <X size={18} />
          </button>

        </div>

      </div>

    </div>

  );

}

export default Toast;