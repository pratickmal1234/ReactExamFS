import React from "react";
import { useDispatch } from "react-redux";
import { deleteTask } from "./redux/notesSlices";

const DeleteModal = ({ setShowDelModel, noteToDelete }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteTask(noteToDelete));
    setShowDelModel(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow-md">
        <h2 className="text-lg font-bold mb-4">
          Are you sure you want to delete?
        </h2>

        <div className="flex gap-3 justify-end">
          <button
            onClick={() => setShowDelModel(false)}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;