import Navbar from './components/Navbar'
import ScoreStats from './components/ScoreStats'
// Assuming these were created per the instructions:
import AddInternForm from './components/AddInternForm'
import InternSearch from './components/InternSearch'
import InternListWithCallback from './components/InternListWithCallback'

/* COMPONENT ARCHITECTURE LAYERS
- Contexts: The Global Database. Holds overarching state (Theme, Interns) accessible to any child.
- Custom Hooks: The Business Logic Engine. Processes forms, math, and filtering off-screen.
- Components: The View Layer (Dumb UI). They strictly fetch data from Hooks/Contexts and render HTML.
App.tsx serves purely as the assembly orchestrator uniting these layers. */

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: '16px', maxWidth: '1000px', margin: '0 auto' }}>
        <ScoreStats />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
          <div>
            <h3>Add New Intern</h3>
            <AddInternForm />
          </div>
          <div>
            <h3>Intern Database</h3>
            <InternSearch />
            <InternListWithCallback />
          </div>
        </div>
      </div>
    </div>
  )
}
export default App