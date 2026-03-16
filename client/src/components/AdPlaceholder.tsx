interface AdPlaceholderProps {
  size?: string;
  className?: string;
  position?: number;
}

export default function AdPlaceholder({ size = "300x250", className = "" }: AdPlaceholderProps) {
  const [width, height] = size.split("x").map(Number);

  return (
    <div
      className={`bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-xs ${className}`}
      style={{ width: `${width}px`, height: `${height}px`, maxWidth: "100%" }}
    >
      <span>Advertisement {size}</span>
    </div>
  );
}
