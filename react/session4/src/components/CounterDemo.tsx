import useCounter from '../hooks/useCounter'

/* 
 HOOK INSTANTIATION & REUSABILITY
This component proves exactly why custom hooks are powerful. We are managing three 
completely separate counters with different rules (basic, bounded, stepped). 
If we didn't extract the logic into `useCounter`, this single file would require 
3 `useState` declarations and 8 separate update functions cluttering the UI layer. 
The hook abstracts the math and state management entirely away from the view.
 */
export default function CounterDemo() {
  const basic = useCounter()
  const bounded = useCounter({ initial: 5, min: 0, max: 10 })
  const stepped = useCounter({ step: 5 })

  return (
    <div style={{ padding: '16px', border: '1px solid #ccc', margin: '16px 0', background: '#f9f9f9', color: '#000' }}>
      <h3>Custom Hook: Counter Demonstration</h3>
      
      <div style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px dotted #ccc' }}>
        <p style={{ margin: '0 0 8px 0' }}><strong>Basic:</strong> {basic.count}</p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={basic.increment}>+</button>
          <button onClick={basic.decrement}>-</button>
          <button onClick={basic.reset}>Reset</button>
        </div>
      </div>

      <div style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px dotted #ccc' }}>
        <p style={{ margin: '0 0 8px 0' }}><strong>Bounded (0–10):</strong> {bounded.count}</p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={bounded.increment}>+</button>
          <button onClick={bounded.decrement}>-</button>
        </div>
      </div>

      <div>
        <p style={{ margin: '0 0 8px 0' }}><strong>Step 5:</strong> {stepped.count}</p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={stepped.increment}>+5</button>
          <button onClick={stepped.decrement}>-5</button>
        </div>
      </div>
    </div>
  )
}