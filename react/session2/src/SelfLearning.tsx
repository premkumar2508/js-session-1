import type { ReactNode, ReactElement, JSX } from 'react'
/*
1. React.FC (Function Component)
`const MyComponent: React.FC<Props>` is a legacy way to type components. It automatically 
typed the return value and implicitly injected `children`. It is now widely considered an 
anti-pattern in modern React. Typing the parameters directly `function MyComponent(props: Props)` 
is stricter, easier to read, and prevents accidental prop bleed.

2. PropsWithChildren
`PropsWithChildren<MyProps>` is a generic utility type. Instead of manually writing 
`children?: ReactNode` inside your interface, you wrap your interface in it. It does the 
exact same thing under the hood, saving you a line of code.

3. The 'key' Prop
`key` is a reserved React keyword used exclusively by the Virtual DOM reconciliation algorithm 
to track list element ordering and rendering efficiency. It is stripped out before the props 
object is passed to your component. If you need the ID inside the component, you must pass 
it explicitly as a separate prop (e.g., `id={item.id}`).
 */

interface PageLayoutProps {
  header:   ReactNode
  children: ReactNode
  footer:   ReactNode
}

function PageLayout({ header, children, footer }: PageLayoutProps) {
  return (
    <div style={{ border: '2px dashed gray', margin: '2rem 0' }}>
      <header style={{ background: '#f0f0f0', padding: '12px' }}>{header}</header>
      <main style={{ padding: '16px' }}>{children}</main>
      <footer style={{ background: '#f0f0f0', padding: '12px' }}>{footer}</footer>
    </div>
  )
}
/* COMMENT: Named Slots vs Children
Use `children` for the primary, continuous block of content (like the body of a blog post). 
Use named slots (`header`, `footer`, `sidebar`) when you need to inject specific fragments of UI 
into exact, non-sequential locations within a complex structural layout. 
*/


interface WrapperProps { content: ReactNode }
function Wrapper({ content }: WrapperProps) { return <div>{content}</div> }

interface IconButtonProps { icon: ReactElement; label: string }
function IconButton({ icon, label }: IconButtonProps) { return <button>{icon} {label}</button> }

interface TooltipProps { trigger: JSX.Element; tip: string }
function Tooltip({ trigger, tip }: TooltipProps) { return <span title={tip} style={{cursor: 'help', borderBottom: '1px dotted #000'}}>{trigger}</span> }

export default function SelfLearning() {
  return (
    <>
      <PageLayout
        header={<h2>Intern Dashboard</h2>}
        footer={<p>© 2026 Engineering</p>}
      >
        <p>This layout uses named slots for the header and footer.</p>
      </PageLayout>

      <div style={{ padding: '1rem', background: '#eef' }}>
        <h3>Type Tests</h3>
        <Wrapper content="I am a simple string passing into ReactNode." />
        <IconButton icon={<span>🔥</span>} label="Fire Button" />
        <Tooltip trigger={<strong>Hover over me</strong>} tip="This requires a strict JSX.Element" />
      </div>
    </>
  )
}