import Card from './Card'

function ExperienceCard({ experience }) {
    return (
        <Card>
            <h2 className="text-lg font-bold mb-4">工作经历</h2>
            <div className="space-y-4">
                {experience.map((exp, index) => (
                    <div
                        key={index}
                        className="border-b border-dashed border-gray-200 dark:border-night-600 pb-4 last:border-0"
                    >
                        <h3 className="font-semibold">{exp.job}</h3>
                        <p className="text-sm text-gray-500">
                            {exp.company} · {exp.location} · {exp.workType}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                            {exp.start} - {exp.end}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                            {exp.description}
                        </p>
                    </div>
                ))}
            </div>
        </Card>
    )
}

export default ExperienceCard
