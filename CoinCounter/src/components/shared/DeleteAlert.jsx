import { IoWarningOutline } from "react-icons/io5";

const DeleteAlert = ({ isOpen, onClose, onConfirm, title = "Delete Transaction" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-slide-up">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-expense-light flex items-center justify-center mb-4">
            <IoWarningOutline className="text-expense" size={32} />
          </div>
          <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
          <p className="text-sm text-text-secondary mb-6">
            Are you sure you want to delete this transaction? This action cannot be undone.
          </p>
          <div className="flex gap-3 w-full">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl border border-border text-text-secondary hover:bg-surface-light transition-colors text-sm font-medium"
              id="delete-cancel-btn"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-2.5 px-4 rounded-xl bg-expense hover:bg-expense/80 text-white transition-colors text-sm font-medium shadow-lg shadow-expense/20"
              id="delete-confirm-btn"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteAlert;
