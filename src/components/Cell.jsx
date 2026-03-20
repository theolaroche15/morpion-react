function Cell({ value, onClick }) {
    return (
        <button onClick={onClick} style={{ width: 60, height: 60 }}>
            {value}
        </button>
    );
}

export default Cell;