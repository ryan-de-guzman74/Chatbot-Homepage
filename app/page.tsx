'use client'

interface SpaceTool {
  id: number
  title: string
  description: string
  icon: JSX.Element
  isNew?: boolean
}

const spaceTools: SpaceTool[] = [
  {
    id: 1,
    title: 'Lesson Plan Generator',
    description: 'Generate and modify comprehensive lesson plans on any topic.',
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    isNew: true,
  },
  {
    id: 2,
    title: 'Multiple Choice Quiz Builder',
    description: 'Generate a quiz on any subject or topic and export to Google Classroom and more.',
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Text Translator',
    description: 'Convert text from one language to another. Choose from 200 supported languages.',
    icon: (
      <div className="w-10 h-10 flex items-center justify-center font-bold text-gray-700 relative">
        <span className="text-2xl">ZA</span>
        <svg className="w-4 h-4 absolute right-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    ),
  },
  {
    id: 4,
    title: 'Worksheet Generator',
    description: 'Generate a worksheet on any subject.',
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Rubric Generator',
    description: 'Generate a rubric for an assignment.',
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
  },
  {
    id: 6,
    title: 'Text Leveler',
    description: 'Adapt a block of text for any grade level.',
    icon: (
      <svg className="w-10 h-10 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
        <path d="M3 18h18v2H3v-2zm0-4h18v2H3v-2zm0-4h18v2H3v-2zm0-4h18v2H3V6z"/>
      </svg>
    ),
  },
]

const suggestedPrompts = [
  'Help me find a fun way to teach my lesson',
  'Help me make a quiz',
  'What is a positive consequence system?',
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50">
      <main className="container mx-auto px-4 py-16 max-w-6xl">
        {/* Hero Section */}
        <section className="text-center mb-20">
          {/* Chatbot Character */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-300 to-blue-500 rounded-full flex items-center justify-center shadow-lg animate-float">
                <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center">
                  <div className="relative w-20 h-20">
                    {/* Eyes */}
                    <div className="absolute top-5 left-5 w-2 h-2 bg-gray-800 rounded-full"></div>
                    <div className="absolute top-5 right-5 w-2 h-2 bg-gray-800 rounded-full"></div>
                    {/* Smile */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-10 h-5 border-2 border-gray-800 border-t-0 rounded-b-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-2 tracking-tight">
            Chat to get started.
          </h1>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-8 tracking-tight">
            Or start with a <span className="text-pink-600">Space!</span>
          </h2>
        </section>

        {/* Spaces Section */}
        <section className="mb-24">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-800">
              Start with a Space
            </h3>
            <a href="#" className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2 transition-colors text-sm md:text-base">
              Explore hundreds more
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Grid of Space Tools */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spaceTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 cursor-pointer relative group hover:-translate-y-1"
              >
                {tool.isNew && (
                  <span className="absolute top-4 right-4 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    New
                  </span>
                )}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {tool.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                      {tool.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Suggested Prompts Section */}
        <section className="text-center">
          <div className="flex flex-wrap justify-center gap-6">
            {suggestedPrompts.map((prompt, index) => (
              <button
                key={index}
                className="text-gray-500 hover:text-gray-700 font-medium text-sm flex items-center gap-2 transition-colors"
              >
                <svg className="w-3 h-3 text-pink-400" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M20 20 L50 50 L80 20 L50 50 L80 80 L50 50 L20 80 Z" />
                </svg>
                {prompt}
              </button>
            ))}
          </div>
        </section>
      </main>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
