function TsxRules() {
  return (
    <div>
      {/* 1. All tags must be explicitly closed (e.g., <input />). HTML is loose; TSX is strict XML parsing. */}
      <input type="text" />
      
      {/* 2. Must use 'className' instead of 'class'. 'class' is a reserved keyword in JavaScript/TypeScript for OOP classes. */}
      <p className="highlight">Styled paragraph</p>
      
      {/* 3. Must use 'htmlFor' instead of 'for'. 'for' is a reserved keyword in JavaScript for loops. */}
      <label htmlFor="email">Email</label>
      <input id="email" type="email" />
      
      {/* 4. Inline styles must be a structured object with camelCase properties, not a string. 
          Why: Allows JavaScript to dynamically mutate individual properties without parsing long string blocks. */}
      <p style={{ color: 'red', fontSize: '16px' }}>Red text</p>
      
      {/* 5. TSX comments use standard bracketed JavaScript evaluation blocks. Standard HTML comment arrows are unparseable. */}
      {/* This is a comment */}
    </div>
  )
}

export default TsxRules