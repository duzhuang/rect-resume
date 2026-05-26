import Card from './Card'

function LanguageCard({ languages }) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">语言</h2>
      <div className="space-y-3">
        {languages.map((lang, index) => (
          <div key={index} className="flex items-center justify-between">
            <span>{lang.name}</span>
            <span className="text-sm text-gray-500">{lang.level}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default LanguageCard
