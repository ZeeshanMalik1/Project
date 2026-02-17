import React, { useState } from "react";

const Addproject = () => {
  const [project, setProject] = useState({
    title: "",
    category: "",
    description: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Project Submitted:", project);
    // You can send this data to your backend here
    // For now, we'll just reset the form
    setProject({ title: "", category: "", description: "" });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border rounded shadow">
      <h2 className="text-xl font-bold mb-5">Add Project</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={project.title}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            placeholder="Enter project title"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Category</label>
          <input
            type="text"
            name="category"
            value={project.category}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            placeholder="Enter project category"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            value={project.description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            placeholder="Enter project description"
            rows={4}
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Add Project
        </button>
      </form>
    </div>
  );
};

export default Addproject;
