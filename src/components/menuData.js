// components/menuData.js
"use client";

const menuData = [
    {
    name: "Home",
    path: "/",
  },
 
  {
    name: "New Launches",
    path: "/new-launches",
  },
  {
    name: "Concerns",
    path: "/concerns",
  },

   {
    name: "Categories",
    path: "/categories",
    submenu: [
      {
        title: "Categories",
        items: [
          { label: "Oil", path: "/collections" },
          { label: "Capsule ", path: "/collections" },
          { label: "Powder ", path: "/collections" },
          { label: "Majoon", path: "/collections" },
        ],
      },
    ],
  },
  {
    name: "Offers",
    path: "/offer",
  },
   {
    name: "Build your box",
    path: "/build-your-own-box",
  },
  {
    name: "Help",
    path: "/help",
  },
];

export default menuData;
