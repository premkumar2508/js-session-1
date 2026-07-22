function SkillList() {
  const skills: string[] = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Node.js', 'React']

  return (
    <div>
      <h3>Skills Covered</h3>
      <ul>
        {skills.map((skill: string, index: number) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
      <p>Total: {skills.length} skills</p>
    </div>
  )
}

export default SkillList
         /* 
             THE RECONCILIATION KEY PROP EXPLORATION
             If you remove the 'key' prop, React throws a console warning. 
             Why: React creates a Virtual DOM map. When list items change position, are added, or deleted, 
             the unique 'key' acts as a primary identifier. It allows the reconciliation algorithm to instantly 
             track which specific item changed and rearrange the real DOM elements instead of fully re-rendering the whole list.
         */