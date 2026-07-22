interface User { name: string; isAdmin: boolean }

function UserBadge({ user }: { user: User }) {
  return <div><p>Logged in as: {user.name}</p>{user.isAdmin && <span>Admin</span>}</div>
}
function InternCard({ user }: { user: User }) {
  return <div style={{ border: '1px solid #ccc', padding: '8px' }}><p>Card Content</p><UserBadge user={user} /></div>
}
function InternList({ user }: { user: User }) {
  return <div><InternCard user={user} /><InternCard user={user} /></div>
}
export default function PropDrillingDemo() {
  const user: User = { name: 'Rahul', isAdmin: true }
  return <InternList user={user} />
}

/*THE PROP DRILLING PROBLEM
`InternList` and `InternCard` are forced to accept `user` as a prop just to hand it to `UserBadge`.
If the `User` interface adds a new requirement (like `token`), every single middleman component 
must have its TypeScript interface manually updated, even though they don't use the data. 
This breaks the Single Responsibility Principle and creates a maintenance.
*/