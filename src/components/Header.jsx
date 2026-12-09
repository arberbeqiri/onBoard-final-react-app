import RoleSwitcher from './RoleSwitcher'

function Header() {
    return (
        <div className="header">
            <div>
                <p className="small-title">OnBoard</p>
                <h1>Hiring Tracker</h1>
                <p className="subtitle">find the right people for your company</p>
            </div>
            <RoleSwitcher />
        </div>
    )
}

export default Header