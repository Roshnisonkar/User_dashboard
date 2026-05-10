const Select = ({
  label,
  name,
  value,
  onChange,
  options,
}) => {
  return (
    <div className="form-group">
      <label>{label}</label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="input"
      >
        {options.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;