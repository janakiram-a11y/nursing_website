import React from "react";

const CommonImageGrid = ({
  items,
  columns = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  gap = "gap-8",
  imagePadding = "p-0",
  cardPadding = "p-5",
  allowHover = true,
}) => {
  return (
    <div className={`grid ${columns} ${gap}`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className={`flex flex-col rounded-xl overflow-hidden border border-[#e5e7eb] shadow-sm group bg-white ${
            allowHover ? "hover:shadow-md transition-all duration-300" : ""
          }`}
        >
          <div className={`aspect-[16/10] w-full overflow-hidden relative ${imagePadding}`}>
            <img
              src={item.image}
              alt={item.title}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                allowHover ? "group-hover:scale-105" : ""
              }`}
            />
          </div>
          <div className={`${cardPadding} flex items-center justify-center min-h-[70px] border-t border-[#e5e7eb]`}>
            <p className="text-[#191919] font-medium text-[1rem] md:text-[1.125rem] text-center font-montserrat leading-tight">
              {item.title}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommonImageGrid;
