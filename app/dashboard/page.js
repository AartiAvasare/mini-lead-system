"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [providers, setProviders] = useState([]);

  async function fetchProviders() {
    const res = await fetch("/api/dashboard");

    const data = await res.json();

    setProviders(data);
  }

  useEffect(() => {
    fetchProviders();

    const interval = setInterval(() => {
      fetchProviders();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h1>Provider Dashboard</h1>

      <table border="1" cellPadding={10}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Quota</th>
            <th>Leads Received</th>
            <th>Remaining</th>
          </tr>
        </thead>

        <tbody>
          {providers.map((provider) => (
            <tr key={provider.id}>
              <td>{provider.name}</td>

              <td>{provider.quota}</td>

              <td>{provider.leads_received}</td>

              <td>{provider.quota - provider.leads_received}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
