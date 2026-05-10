const Input = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  className = "",
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`border border-gray-300 rounded-xl px-4 py-3 outline-none w-full focus:ring-2 focus:ring-black ${className}`}
      />
    </div>
  );
};

export default Input;