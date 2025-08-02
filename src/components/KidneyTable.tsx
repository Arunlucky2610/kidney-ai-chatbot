import React from 'react';
import { kidneyData } from '../data/kidneyData';

export const KidneyTable: React.FC = () => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead>
          <tr>
            <th className="px-4 py-2">వ్యాధి పేరు</th>
            <th className="px-4 py-2">ఆహారం</th>
            <th className="px-4 py-2">ఆహార చిత్రాలు</th>
            <th className="px-4 py-2">మందులు</th>
            <th className="px-4 py-2">జాగ్రత్తలు</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(kidneyData).map(([key, data]) => (
            <tr key={key}>
              <td className="border px-4 py-2">{data.problem}</td>
              <td className="border px-4 py-2">
                {data.diet.map(item => item.name).join(", ")}
              </td>
              <td className="border px-4 py-2">
                {data.diet.map(item => (
                  <img 
                    key={item.name}
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-16 h-16 object-cover inline-block mr-2"
                  />
                ))}
              </td>
              <td className="border px-4 py-2">
                {data.medicines.map(med => `${med.name} (${med.timing})`).join(", ")}
              </td>
              <td className="border px-4 py-2">
                {data.precautions.join(", ")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};