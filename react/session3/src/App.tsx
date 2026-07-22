import Counter from './Counter'
import StateTypes from './StateTypes'
import InternForm from './InternForm'
import TogglePanel from './TogglePanel'
import InternObjectForm from './InternObjectForm'
import InternList from './InternList'
import InternLoader from './InternLoader'
import FilteredInterns from './FilteredInterns'
import EscapeHandler from './EscapeHandler'
import FocusInput from './FocusInput'
import RefVsState from './RefVsState'
import StopwatchRef from './StopwatchRef'
import Dashboard from './Dashboard'
import LiveTimer from './SelfLearning'

function App() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'none' }}>
        <Counter />
        <StateTypes />
        <InternForm />
        <TogglePanel />
        <InternObjectForm />
        <InternList />
        <InternLoader />
        <FilteredInterns />
        <EscapeHandler />
        <FocusInput />
        <RefVsState />
        <StopwatchRef />
      </div>

      <Dashboard />
      <LiveTimer />
    </div>
  )
}
export default App