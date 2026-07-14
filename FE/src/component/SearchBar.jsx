function SearchBar({ keyword, setKeyword, onSearch }) {

    return (
        <div>

            <input
                type="text"
                placeholder="Tìm khóa học..."
                value={keyword}
                onChange={(e) =>
                    setKeyword(e.target.value)
                }
            />

            <button onClick={onSearch}>
                Tìm kiếm
            </button>

        </div>
    );
}

export default SearchBar;