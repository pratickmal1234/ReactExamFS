import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createTask, getAllTasks } from "../components/redux/notesSlices";
import { MainSection } from "../components/MainSection";
import { Footer } from "./Footer";
import { Headers } from "./Headers";

export const Home = () => {
  const dispatch = useDispatch();
  const { tasks, loading } = useSelector((state) => state.task);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    dispatch(getAllTasks());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("title is required!");
    } else if (formData.title.length < 3) {
      alert("title should be more than 3 characters");
    } 

     if (!formData.description.trim()) {
      alert("description is required!");
    } else if (formData.description.length < 10) {
      alert("description should be more than 10 characters");
    } 

    dispatch(createTask(formData));
    setFormData({ title: "", description: "" });
  };

  return (
    <>
    <Headers />
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">

        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded-md shadow-md mb-6"
        >
          <h2 className="text-xl font-bold mb-3">Add Task</h2>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full mb-3 p-2 border rounded"
            required
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full mb-3 p-2 border rounded"
            required
          />

          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Add
          </button>
        </form>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <MainSection  />
        )}
      </div>
    </div>
<Footer />
    </>
  );
};