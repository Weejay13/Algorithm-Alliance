import React from 'react';

const ProjectCard = ({ project, onDonate }) => {
    const percentage = Math.min(
        (project.currentAmount / project.targetAmount) * 100,
        100
    );

    return (
        <div className="group bg-white rounded-2xl p-8 card-hover shadow-lg border border-gray-100 relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50 group-hover:scale-150 transition-transform duration-700 ease-in-out"></div>

            <div className="relative z-10 flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                            Community Project
                        </span>
                        <span className="text-sm font-semibold text-gray-400">
                            ID: #{project.id}
                        </span>
                    </div>

                    <h3 className="text-3xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {project.name}
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                        {project.description}
                    </p>

                    <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 mb-6">
                        <div className="flex justify-between items-end mb-2">
                            <div>
                                <span className="text-sm text-gray-500 font-medium uppercase tracking-wide">Raised</span>
                                <div className="text-2xl font-bold text-gray-900">
                                    <span className="text-sm align-top text-gray-500 mr-1">KES</span>
                                    {project.currentAmount.toLocaleString()}
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-sm text-gray-500 font-medium uppercase tracking-wide">Goal</span>
                                <div className="text-xl font-semibold text-gray-600">
                                    {project.targetAmount.toLocaleString()}
                                </div>
                            </div>
                        </div>

                        <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                            <div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${percentage}%` }}
                            >
                                {/* Shimmer effect */}
                                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-20 animate-pulse"></div>
                            </div>
                        </div>
                        <div className="flex justify-end mt-1">
                            <span className="text-sm font-bold text-blue-600">{percentage.toFixed(1)}% funded</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => onDonate(project)}
                            className="btn-primary w-full md:w-auto flex items-center justify-center gap-2 group-hover:gap-3 transition-all"
                        >
                            <span>Donate via M-Pesa</span>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        </button>
                        <button className="px-6 py-2 rounded-full border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
                            Share
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
