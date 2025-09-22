import React from "react";

function FavoriteToast({ type, movie, onUndo, onClick }) {
  let bgColor, icon, message;

  switch (type) {
    case "add": bgColor = "bg-green-500"; icon="❤️"; message=`Added "${movie.Title}"`; break;
    case "remove": bgColor = "bg-red-500"; icon="🗑️"; message=`Removed "${movie.Title}"`; break;
    case "clearAll": bgColor = "bg-red-600"; icon="🗑️"; message="All favorites cleared"; break;
    default: bgColor="bg-gray-500"; icon=""; message=""; 
  }

  return (
    <div
      className={`max-w-xs w-full ${bgColor} text-white px-4 py-2 rounded-lg shadow-lg flex justify-between items-center gap-2 cursor-pointer`}
      onClick={() => { if(type==="add" && onClick) onClick(); }}
    >
      <span className="flex items-center gap-2">
        <span className={`${type==="add"?"animate-pulse-heart":type==="remove"?"animate-shake-trash":""}`}>{icon}</span>
        {message}
      </span>
      {onUndo && <button className="text-yellow-300 font-bold px-2 py-1 hover:underline" onClick={(e)=>{e.stopPropagation(); onUndo();}}>Undo</button>}
    </div>
  );
}

export default FavoriteToast;
