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
          { label: "Oil", path: "/property" },
          { label: "Capsule ", path: "/property" },
          { label: "Powder ", path: "/property" },
          { label: "Majoon", path: "/property" },
        ],
      },
    ],
  },
  {
    name: "Offers",
    path: "/offers",
  },
   {
    name: "Build your box",
    path: "/build-your-box",
  },
  {
    name: "Help",
    path: "/help",
  },
];

export default menuData;
