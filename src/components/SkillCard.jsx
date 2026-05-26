import Card from './Card'

function SkillCard({ skills }) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">技能</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex rounded-lg bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </Card>
  )
}

export default SkillCard
