import { useState, useRef, useEffect } from "react";
import { HexColorPicker } from "react-colorful";

interface SimpleColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  size?: number;
}

const ColorPicker: React.FC<SimpleColorPickerProps> = ({
  color,
  onChange,
  size = 8,
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [position, setPosition] = useState<"top" | "bottom" | "left" | "right">(
    "bottom"
  );
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setShowPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (showPicker && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;

      // Default: below and to the right
      let newPosition: typeof position = "bottom";

      // If not enough space at bottom → show on top
      if (rect.bottom + 250 > viewportHeight) {
        newPosition = "top";
      }

      // If not enough space on right side → show on left
      if (rect.right + 230 > viewportWidth) {
        newPosition = "left";
      }

      setPosition(newPosition);
    }
  }, [showPicker]);

  return (
    <div className="relative inline-block" ref={pickerRef}>
      <button
        aria-label="Select custom QR color"
        ref={buttonRef}
        type="button"
        onClick={() => setShowPicker(!showPicker)}
        className="rounded-full border border-gray-300 shadow-sm"
        style={{
          width: `${size * 4}px`,
          height: `${size * 4}px`,
          backgroundColor: color,
        }}
      />

      {showPicker && (
        <div
          className={`absolute z-50 mt-2 border-2 border-gray-200 rounded-lg shadow-[0_0_20px_rgba(100,100,100,0.5)] bg-white`}
          style={{
            ...(position === "bottom"
              ? { top: "100%", left: 0 }
              : position === "top"
              ? { bottom: "100%", left: 0 }
              : position === "left"
              ? { top: 0, right: "110%" }
              : { top: 0, left: "110%" }),
          }}
        >
          <HexColorPicker color={color} onChange={onChange} />
        </div>
      )}
    </div>
  );
};

export default ColorPicker;
