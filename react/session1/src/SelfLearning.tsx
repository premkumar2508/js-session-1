function SelfLearning() {
  return (
    <div style={{ padding: '2rem', background: '#f9f9f9', marginTop: '2rem', borderRadius: '8px' }}>
      <h3>Self-Learning Checkpoint</h3>
      <p>All core explorations documented safely within source comments.</p>
    </div>
  )
}

export default SelfLearning

/* 
1. React.StrictMode
   StrictMode is a development-only helper tool wrapper inside `main.tsx`. It intentionally 
   double-renders every component during initialization. This forces the discovery of dangerous 
   side effects, memory leaks, and obsolete lifecycles before the code reaches deployment.
   
2. Controlled vs Uncontrolled Components
   - Controlled: A component whose input element values are bound completely to a live 
     React state container. React acts as the single source of truth.
   - Uncontrolled: An element that handles its state inside the native browser DOM internally. 
     You fetch its current value using a `useRef` reference pointer when needed.

3. Index as Key Anti-pattern
   Using an item's array array 'index' as its key prop is highly dangerous. If you re-order or sort 
   the list, the item at index 0 shifts positions, but its key identifier *remains* 0. This confuses 
   React's engine, causing visual glitches where values or input inputs stay attached to the wrong item. 
   Always utilize an unmutated database string primary key (e.g., `user.id`).

4. Key Props on Fragments
   You can pass keys to fragments ONLY by declaring the fully explicit syntactic name `<React.Fragment key={id}>`. 
   The shorthand syntax bracket structure `<>...</>` cannot receive any props or keys whatsoever.
*/