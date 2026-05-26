import { DocumentIcon,ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import Card from './Card'

function ResumeCard({profile}) {
  return (
    <Card>
      <h2 className="text-lg font-bold mb-4">简历</h2>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <DocumentIcon className="w-8 h-8 text-amber-500" />
          <div>
            <p className="font-medium">{profile.name}</p>
            <p className="text-sm text-sky-500">PDF & DOC</p>
          </div>
        </div>
        <a
          href="/resume.pdf"
          download
          className="flex items-center justify-center w-10 h-10 bg-amber-100 text-amber-600 rounded-full hover:bg-amber-200 transition-colors"
        >
          <ArrowDownTrayIcon className="w-5 h-5 text-amber-500" />
        </a>
      </div>
    </Card>
  )
}

export default ResumeCard
