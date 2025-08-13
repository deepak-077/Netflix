import { useRef, useEffect } from "react";

function LanguageSelector({ language, setLanguage, setClicked }) {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      function handleClickOutside(event) {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setClicked(false);
        }
      }

      document.addEventListener("click", handleClickOutside);
      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }, 0);

    return () => clearTimeout(timer);
  }, [setClicked]);

  return (
    <div
      ref={dropdownRef}
      className="absolute bg-black text-white flex flex-col top-[35px] right-0 w-[125px] rounded-md z-50 shadow-md"
    >
      <button
        onClick={() => {
          setLanguage("EN");
          setClicked(false);
        }}
        className="py-2 px-4 hover:bg-gray-700 text-left"
      >
        English
      </button>

      <button
        onClick={() => {
          setLanguage("HI");
          setClicked(false);
        }}
        className="py-2 px-4 hover:bg-gray-700 text-left"
      >
        Hindi
      </button>
    </div>
  );
}

export default LanguageSelector;
