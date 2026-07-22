import type { ReactNode } from 'react'
/*
 THE CHILDREN PROP AND REACTNODE
`ReactNode` is a TypeScript union type that encompasses everything React can possibly render: 
strings, numbers, booleans, JSX elements, or arrays of these. 
A required `children` prop forces the developer to put something inside the `<Card>...</Card>` tags.
Making it optional (`children?`) allows the component to act as a self-closing tag `<Card />` when empty.
 */
interface CardProps {
  title:     string
  children?: ReactNode
}

function Card({ title, children }: CardProps) {
  return (
    <div className="card" style={{ border: '2px solid #333', borderRadius: '8px', margin: '1rem 0' }}>
      <h3 className="card-title" style={{ background: '#333', color: '#fff', padding: '0.5rem', margin: 0 }}>
        {title}
      </h3>
      {children && (
        <div className="card-body" style={{ padding: '1rem' }}>
          {children}
        </div>
      )}
    </div>
  )
}

export default Card