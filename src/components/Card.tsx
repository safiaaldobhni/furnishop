import React from "react";
import clsx from "clsx";
import Button from "./Button";

type CardProps = {
  imageSrc: string;
  altText: string;
  title: string;
  price?: string;
  oldPrice?: string;
  onAddClick?: () => void;
  className?: string;
};

const Card: React.FC<CardProps> = ({
  imageSrc,
  altText,
  title,
  price,
  oldPrice,
  onAddClick,
  className = "",
}) => {
  return (
     <div
      className={clsx(
        "border rounded-xl p-4 shadow-sm hover:shadow-lg transition text-center bg-white",
        className
      )}
    >
      <img src={imageSrc} alt={altText} className="w-full h-32 object-contain mb-4" />

      <div className="text-sm font-medium text-gray-900 mb-1">
        {title}
      </div>

      {(price || oldPrice || onAddClick) && (
        <div className="p-4 bg-white text-gray-900">
          {oldPrice && (
            <p className="text-sm line-through text-gray-500">{oldPrice}</p>
          )}
          {price && (
            <p className="text-lg font-bold text-indigo-600">{price}</p>
          )}

          {onAddClick && (
            <Button
              onClick={onAddClick}
              variant="ghost"
              className="mt-2 w-8 h-8 p-0 rounded-full flex items-center justify-center"
              aria-label={`Add ${title}`}
            >
              +
            </Button>
          )}
        </div>
      )}
    </div>
    
  );
};

export default Card;
