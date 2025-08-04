import React from "react";

type ListItemProps = {
  title: string;
  description: string;
};

const ListItem: React.FC<ListItemProps> = ({ title, description }) => {
  return (
    <li className="flex items-start space-x-4 bg-white p-4 m-3 hover:shadow transition rounded-md">
      <div className="bg-black text-white rounded-full p-2 flex items-center justify-center w-10 h-10">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div>
        <h3 className="text-lg text-black font-semibold">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </li>
  );
};

export default ListItem;
