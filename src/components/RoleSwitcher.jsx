import { useContext } from 'react'
import { RoleContext } from '../context/RoleContext'

function RoleSwitcher() {
    const { role, setRole } = useContext(RoleContext)

    return (
        <div className="role-switcher">
            <p>You are:</p>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Company">Company</option>
                <option value="Job seeker">Job seeker</option>
            </select>
        </div>
    )
}

export default RoleSwitcher