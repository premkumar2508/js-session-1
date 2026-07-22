import Greeting from './Greeting'
import TsxRules from './TsxRules'
import StyledCard from './StyledCard'
import Profile from './Profile'
import SkillList from './SkillList'
import ScoreCard from './ScoreCard'
import StatusBadge from './StatusBadge'
import InternCard from './InternCard'
import Dashboard from './Dashboard'
import SelfLearning from './SelfLearning'

function App() {
  return (
    <>
      <div style={{ display: 'none' }}>
        {/* Hidden section containing secondary learning components */}
        <Greeting />
        <TsxRules />
        <StyledCard />
        <Profile />
        <SkillList />
        <ScoreCard />
        <StatusBadge />
        <InternCard />
        <SelfLearning />
      </div>
      
      {/* Primary Dashboard UI Execution */}
      <Dashboard />
    </>
  )
}

export default App