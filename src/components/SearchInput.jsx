const SearchInput = ({ onChange, value }) => {
  return (
    <input
      type="search"
      onChange={onChange}
      value={value}
      placeholder="Search..."
    />
  );
};

export default SearchInput;
