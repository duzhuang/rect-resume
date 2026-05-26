import { EnvelopeIcon, PhoneIcon, CalendarIcon,ComputerDesktopIcon } from '@heroicons/react/24/outline'
import Card from './Card'


const iconMap = {
    EnvelopeIcon,
    PhoneIcon,
    ComputerDesktopIcon,
    CalendarIcon,
}

function InfoCard({ info }) {
    return (
        <Card>
            <h2 className="text-lg font-bold mb-4">个人信息</h2>
            <div className="space-y-3">
                {info.map((item, index) => {
                    const Icon = iconMap[item.icon]
                    return (
                        <div key={index} className="flex items-center gap-3">
                            {Icon && <Icon className="w-5 h-5 text-amber-500" />}
                            <div>                                
                                <p className="text-sm">{item.value}</p>
                                <p className="text-xs text-gray-500">{item.name}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </Card>
    )
}

export default InfoCard