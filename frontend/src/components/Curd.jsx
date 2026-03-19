import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DeleteModal from "./DeleteModal";

export const Curd = ({ title, description, id }) => {
  const [showDelModel, setShowDelModel] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);

  const navigate = useNavigate();

  return (
    <>
      <div className="flex justify-between items-center bg-white p-3 mb-3 rounded shadow">
        
        <div>
          <h3 className="font-bold">{title}</h3>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() =>
              navigate(`/update/${id}`, {
                state: { title, description },
              })
            }
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Edit
          </button>

          <button
            onClick={() => {
              setShowDelModel(true);
              setNoteToDelete(id);
            }}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        </div>
      </div>

      {showDelModel && (
        <DeleteModal
          setShowDelModel={setShowDelModel}
          noteToDelete={noteToDelete}
        />
      )}
    </>
  );
};