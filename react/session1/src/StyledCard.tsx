function StyledCard() {
  return (
    <div className="card">
      <h3 className="card-title">Styled with className</h3>
      {/* Double curly braces : The outer brace evaluates code, the inner brace defines a standard JS object literal. */}
      <p style={{ color: 'steelblue', fontSize: '14px' }}>
        This paragraph uses inline styles in TSX.
      </p>
      <p style={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
        Bold and uppercase text.
      </p>
    </div>
  )
}

export default StyledCard