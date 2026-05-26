import { AcademicCapIcon, CalendarDaysIcon } from '@heroicons/react/24/outline'
import Card from './Card'

function EducationCard({ education }) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">教育背景</h2>
      <div className="space-y-4">
        {education.map((edu, index) => (
          <div
            key={index}
            className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0"
          >
            {edu.badge ? (
              <img src={edu.badge} alt={edu.college} className="w-12 h-12 rounded object-contain flex-shrink-0" />
            ) : (
              <AcademicCapIcon className="w-12 h-12 text-gray-400 flex-shrink-0" />
            )}
            <div className="flex-1">
              <h3 className="font-semibold">{edu.college}</h3>
              <p className="text-sm text-gray-500">{edu.course}</p>
            </div>
            <div className="flex items-center gap-1 text-gray-400 text-sm flex-shrink-0">
              <CalendarDaysIcon className="w-4 h-4" />
              <span>{edu.start} – {edu.end}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default EducationCard
