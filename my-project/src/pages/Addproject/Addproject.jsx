import React, { useState } from "react";
import { Send, Layout, Tag, AlignLeft } from "lucide-react";

const Addproject = () => {
  const [project, setProject] = useState({
    title: "",
    category: "",
    description: "",
  });

  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Project Submitted:", project);
    setProject({ title: "", category: "", description: "" });
  };

  return (
    <div className="w-full transition-colors duration-300">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          Create New Project
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Fill in the details below to initialize your new project workspace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <Layout size={16} className="text-indigo-500" />
            Project Title
          </label>
          <input
            type="text"
            name="title"
            value={project.title}
            onChange={handleChange}
            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            placeholder="e.g. E-commerce Dashboard"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <Tag size={16} className="text-indigo-500" />
            Category
          </label>
          <select
            name="category"
            value={project.category}
            onChange={handleChange}
            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none"
            required
          >
            <option value="" disabled>Select a category</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile App">Mobile App</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Branding">Branding</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <AlignLeft size={16} className="text-indigo-500" />
            Description
          </label>
          <textarea
            name="description"
            value={project.description}
            onChange={handleChange}
            className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"
            placeholder="Describe the project scope and objectives..."
            rows={4}
            required
          ></textarea>
        </div>

        <div className="pt-4 flex items-center gap-3">
          <button
            type="submit"
            className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-200 dark:shadow-none flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send size={18} />
            Publish Project
          </button>
        </div>
      </form>
    </div>
  );
};

export default Addproject;