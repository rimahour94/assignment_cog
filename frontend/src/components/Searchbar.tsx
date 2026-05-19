interface Props {
  value: string;
  handleChange: (value: string) => void;
}

const SearchBar = ({ value, handleChange }: Props) => {
  return (
    <input
      value={value}
      onChange={(e) => handleChange(e.target.value)}
      placeholder="Search tasks..."
      className="w-full border p-3 rounded-lg"
    />
  );
};

export default SearchBar;
