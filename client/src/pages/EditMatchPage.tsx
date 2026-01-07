import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDataContext } from '../context/DataContext';

const EditMatchPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { matches, editMatch, deleteMatch } = useDataContext();
  const match = matches.find((m) => m.MatchID === id);
  const [form, setForm] = useState(match ? { ...match } : null);

  if (!form) return <div className="max-w-2xl mx-auto py-12">Match not found.</div>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(form => form ? { ...form, [name]: value } : form);
  };
  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Don't send MatchID in the update payload
    const { MatchID, ...updates } = form;
    await editMatch(id!, updates);
    navigate('/');
  };
  const handleDelete = async () => {
    await deleteMatch(id!);
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">Edit Match</h1>
      <form onSubmit={handleEdit} className="space-y-4">
        {Object.keys(form).map((key) => (
          <div key={key}>
            <label className="block text-sm font-medium text-gray-700">{key}</label>
            <input
              name={key}
              value={form[key as keyof typeof form]}
              onChange={handleChange}
              className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
              readOnly={key === 'MatchID'}
              disabled={key === 'MatchID'}
            />
          </div>
        ))}
        <div className="flex gap-4 mt-4">
          <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">Save</button>
          <button type="button" onClick={handleDelete} className="px-4 py-2 rounded bg-red-600 text-white font-semibold hover:bg-red-700 transition">Delete</button>
        </div>
      </form>
    </div>
  );
};

export default EditMatchPage;
