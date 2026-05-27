"use client";
import { useState } from "react";
export default function RequestService() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    service: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("form submitted");

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    alert(data.message);
  };
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">Request Service</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border p-2"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="border p-2"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          className="border p-2"
          value={formData.city}
          onChange={handleChange}
        />

        <select
          className="border p-2"
          name="service"
          value={formData.service}
          onChange={handleChange}
        >
          <option>Select Service</option>

          <option>Service 1</option>

          <option>Service 2</option>

          <option>Service 3</option>
        </select>

        <textarea
          placeholder="Description"
          name="description"
          className="border p-2"
          value={formData.description}
          onChange={handleChange}
        />

        <button className="bg-black text-white p-2" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}
