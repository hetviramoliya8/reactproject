import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addData, deleteData, fetchData, updateData } from "../Feature/ApiSlice";

export default function ApiData() {
  const dispatch = useDispatch();

  const [formdata, setFormdata] = useState({
    name: "",
    age: "",
    city: "",
    subject: "",
    gender: "",
  });

  const [editIndex, setEditIndex] = useState(null);

  const data = useSelector((state) => state.ApiKey.record);

  useEffect(() => {
    dispatch(fetchData());
  }, []);

  const handleChange = (e) => {
    setFormdata({ ...formdata,
       [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex === null) {
      dispatch(addData({ ...formdata }));
    } else {
      dispatch(updateData({ id:editIndex, formdata }));
    }

    setEditIndex(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteData(id));
  };

  const handleEdit = (id) => {
    let singleData = data.find((item) => item.id === id);
    setFormdata({
      name: singleData.name,
      age: singleData.age,
      city: singleData.city,
      subject: singleData.subject,
      gender: singleData.gender,
    });
    setEditIndex(id);
  };

  return (
    <div className="min-h-screen bg-linear-to-br bg-black py-10 ">
      <div className="max-w-6xl mx-auto mt-10">

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-center text-white mb-10 drop-shadow-lg">
          ✨ Modern Redux CRUD Panel
        </h1>

        {/* FORM CARD */}
        <div className="w-full flex gap-30 mt-20">

        <div className="backdrop-blur-xl w-350  bg-trasperant shadow-xl border border-white/40 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-white">
            {editIndex === null ? "➕ Add New Entry" : "✏️ Update Entry"}
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* FLOATING LABEL INPUT */}
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formdata.name}
                onChange={handleChange}
                required
                className="peer bg-transparent border-b-2 border-gray-400  outline-none w-full py-3"
              />
              <label className="absolute left-0 top-2 text-gray-500  peer-focus:text-sm peer-focus:-top-4 transition-all peer-valid:-top-4 peer-valid:text-sm">
                Full Name
              </label>
            </div>

            <div className="relative">
              <input
                type="number"
                name="age"
                value={formdata.age}
                onChange={handleChange}
                required
                className="peer bg-transparent border-b-2 border-gray-400 focus:border-indigo-600 outline-none w-full py-3"
              />
              <label className="absolute left-0 top-2 text-gray-500 peer-focus:text-indigo-600 peer-focus:text-sm peer-focus:-top-4 transition-all peer-valid:-top-4 peer-valid:text-sm">
                Age
              </label>
            </div>

            <div className="relative">
              <input
                type="text"
                name="city"
                value={formdata.city}
                onChange={handleChange}
                required
                className="peer bg-transparent border-b-2 border-gray-400  outline-none w-full py-3"
              />
              <label className="absolute left-0 top-2 text-gray-500 peer-focus:text-sm peer-focus:-top-4 transition-all peer-valid:-top-4 peer-valid:text-sm">
                City
              </label>
            </div>

            <div className="relative">
              <input
                type="text"
                name="subject"
                value={formdata.subject}
                onChange={handleChange}
                required
                className="peer bg-transparent border-b-2 border-gray-400 focus:border-indigo-600 outline-none w-full py-3"
              />
              <label className="absolute left-0 top-2 text-gray-500 peer-focus:text-indigo-600 peer-focus:text-sm peer-focus:-top-4 transition-all peer-valid:-top-4 peer-valid:text-sm">
                Subject
              </label>
            </div>

            <div className="relative md:col-span-2">
              <select
                name="gender"
                value={formdata.gender}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b-2 border-gray-400 focus:border-indigo-600 py-3 outline-none"
              >
                <option value="" className="text-gray-500">Select Gender</option>
                <option value="Male" className="text-gray-700">Male</option>
                <option value="Female" className="text-gray-700">Female</option>
                <option value="Other" className="text-gray-700">Other</option>
              </select>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="md:col-span-2 w-full bg-white font-semibold py-3 rounded-xl shadow-lg"
            >
              {editIndex === null ? "Add Data" : "Update Data"}
            </button>
          </form>
        </div>

        {/* DISPLAY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-white backdrop-blur-lg border w-100 h-60 mt-18 shadow-xl rounded-2xl p-6 hover:scale-[1.02] transition-transform"
            >
              <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
              <p className="text-gray-700">Age: {item.age}</p>
              <p className="text-gray-700">City: {item.city}</p>
              <p className="text-gray-700">Subject: {item.subject}</p>
              <p className="text-gray-700">Gender: {item.gender}</p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleEdit(item.id)}
                  className="flex-1 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="flex-1 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          </div>
        </div>

      </div>
    </div>
  );
}
