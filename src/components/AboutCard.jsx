import { NavLink } from 'react-router-dom'
import Card from './Card'

function AboutCard({ aboutMe }) {
    const navItems = [
        { to: '/', label: '经历' },
        { to: '/education', label: '教育' },
        { to: '/projects', label: '项目' },
    ];

    return (
        <Card>
            <h2 className="text-lg font-bold mb-4">关于我</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{aboutMe}</p>
            <nav className="flex gap-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? 'bg-amber-500 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-night-700 dark:text-gray-300'
                            }`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </Card>
    )
}

export default AboutCard;