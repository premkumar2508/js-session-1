function StatusBadge() {
  const isAdmin:    boolean  = true
  const hasWarning: boolean  = false
  const isVerified: boolean  = true
  const messages:   string[] = ['Assignment submitted', 'PR created']

  return (
    <div>
      {isAdmin && <span>Admin</span>}
      {hasWarning && <p style={{ color: 'orange' }}>Warning: incomplete tasks</p>}
      {isVerified && <span>Verified</span>}

      {/*
         THE SHORT-CIRCUIT NUMBER GOTCHA EXPLORATION
         If you change 'messages.length > 0' to just 'messages.length' and provide an empty array:
         The browser will render the literal primitive number "0" onto the viewport.
         Why: JavaScript evaluation logic short-circuits on falsy primitives. Since 0 is falsy, 
         the `&&` operator immediately returns the value on the left side (the number 0) instead of a boolean false. 
         React does not render booleans, but it *will* render raw numbers. Always use explicit boolean checks like `.length > 0`.
      */}
      {messages.length === 0 && <p>No messages yet</p>}
      {messages.length > 0 && (
        <ul>
          {messages.map((msg: string, i: number) => <li key={i}>{msg}</li>)}
        </ul>
      )}
    </div>
  )
}

export default StatusBadge