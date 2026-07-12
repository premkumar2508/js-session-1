import InternCard from './InternCard'
import ProfileCard from './ProfileCard'
import InternProfile, { type Intern } from './InternProfile'
import Card from './Card'
import Dashboard from './Dashboard'
import SelfLearning from './SelfLearning'

function App() {
  const priya: Intern = { id: 2, name: 'Priya', score: 78, isPresent: true, skills: ['Node.js', 'TypeScript'] }

  /*  TYPESCRIPT CATCHES WRONG PROPS
  If you pass score="92" (string), TS throws: "Type 'string' is not assignable to type 'number'."
  If you remove `isPresent`, TS throws: "Property 'isPresent' is missing..."
  This guarantees you never push a fatal type mismatch to production, unlike vanilla JavaScript which would silently render NaN.
  
   THE SPREAD OPERATOR
  `{...priya}` takes every key-value pair inside the `priya` object and injects them as individual props. 
  It is useful when passing a massive object down multiple component layers without manually re-typing every prop. 
  It becomes dangerous/unclear if the object contains extra data the component doesn't need, causing unnecessary re-renders.
  */

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'none' }}>
        {/* Hidden previous exercises */}
        <InternCard name="Rahul" score={92} isPresent={true} />
        <ProfileCard name="Rahul" role="Frontend" score={92} />
        <InternProfile intern={priya} />
        <Card title="Test"><p>Content</p></Card>
      </div>

      <Dashboard />
      <SelfLearning />
    </div>
  )
}

export default App