import { useState } from 'react'
import { StarIcon, CodeBracketIcon } from '@heroicons/react/24/outline'
import Card from './Card'

const ITEMS_PER_PAGE = 2

function ProjectCard({ projects }) {
    const [currentPage, setCurrentPage] = useState(1)
    const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE)
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    const currentProjects = projects.slice(startIndex, endIndex)

    return (
        <Card>
            <h2 className="text-lg font-bold mb-4">Projects</h2>
            <div className="space-y-4">
                {currentProjects.map((project, index) => (
                    <div
                        key={startIndex + index}
                        className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0"
                    >
                        <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            {project.icon ? (
                                <img src={project.icon} alt={project.name} className="w-14 h-14 object-contain" />
                            ) : (
                                <CodeBracketIcon className="w-8 h-8 text-blue-600" />
                            )}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{project.name}</h3>
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="flex items-center gap-1 text-xs text-gray-400">
                                    <CodeBracketIcon className="w-3 h-3" />
                                    {project.language}
                                </span>
                                <span className="flex items-center gap-1 text-xs text-gray-500">
                                    <StarIcon className="w-3 h-3" />
                                    {project.stars > 1000 ? `+${(project.stars / 1000).toFixed(1)}k` : project.stars}
                                </span>
                                <span className="flex items-center gap-1 text-xs text-gray-500">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                    </svg>
                                    {project.forks > 1000 ? `${(project.forks / 1000).toFixed(1)}k` : project.forks}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">
                                {project.description}
                            </p>
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-2 px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                Github
                            </a>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-500">
                    Showing {startIndex + 1} to {Math.min(endIndex, projects.length)} of {projects.length} results
                </span>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-2 py-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                    >
                        &lt;
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-2 py-1 rounded ${currentPage === page
                                ? 'bg-amber-100 text-amber-600'
                                : 'text-gray-400 hover:text-gray-600'
                            }`}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-2 py-1 text-gray-400 hover:text-gray-600 disabled:opacity-50"
                    >
                        &gt;
                    </button>
                </div>
            </div>
        </Card>
    )
}

export default ProjectCard
