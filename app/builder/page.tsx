'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { InputField } from '@/components/InputField'
import { ProjectCard, Project } from '@/components/ProjectCard'
import { PortfolioPreview, PortfolioData } from '@/components/PortfolioPreview'

export default function Builder() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const portfolioId = searchParams.get('id')

  const [portfolioData, setPortfolioData] = useState<PortfolioData>({
    name: '',
    bio: '',
    email: '',
    phone: '',
    website: '',
    skills: [],
    projects: []
  })

  const [currentProject, setCurrentProject] = useState<Omit<Project, 'id'>>({
    title: '',
    description: '',
    techStack: [],
    link: ''
  })

  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)
  const [skillInput, setSkillInput] = useState('')
  const [techStackInput, setTechStackInput] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [portfolioTitle, setPortfolioTitle] = useState('')
  const [saving, setSaving] = useState(false)

  // Check authentication
  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth')
    }
  }, [user, loading, router])

  // Load portfolio data
  useEffect(() => {
    if (user && portfolioId) {
      loadPortfolio()
    } else if (user) {
      // Load from localStorage for new portfolio
      loadFromLocalStorage()
    }
  }, [user, portfolioId])

  const loadPortfolio = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .eq('id', portfolioId)
        .eq('user_id', user?.id)
        .single()

      if (error) {
        console.error('Error loading portfolio:', error)
        loadFromLocalStorage()
      } else {
        setPortfolioData(data.data)
        setPortfolioTitle(data.title)
      }
    } catch (error) {
      console.error('Error loading portfolio:', error)
      loadFromLocalStorage()
    }
  }

  const loadFromLocalStorage = () => {
    const savedData = localStorage.getItem('portfolioData')
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        setPortfolioData(parsed)
      } catch (error) {
        console.error('Error loading saved data:', error)
      }
    }
  }

  // Save data to localStorage whenever portfolioData changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('portfolioData', JSON.stringify(portfolioData))
    }
  }, [portfolioData, user])

  const updatePortfolioData = (field: keyof PortfolioData, value: any) => {
    setPortfolioData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const addSkill = () => {
    if (skillInput.trim() && !portfolioData.skills.includes(skillInput.trim())) {
      updatePortfolioData('skills', [...portfolioData.skills, skillInput.trim()])
      setSkillInput('')
    }
  }

  const removeSkill = (skillToRemove: string) => {
    updatePortfolioData('skills', portfolioData.skills.filter(skill => skill !== skillToRemove))
  }

  const addProject = () => {
    if (currentProject.title.trim() && currentProject.description.trim()) {
      const newProject: Project = {
        ...currentProject,
        id: editingProjectId || Date.now().toString(),
        techStack: techStackInput ? techStackInput.split(',').map(tech => tech.trim()).filter(tech => tech) : []
      }

      if (editingProjectId) {
        // Update existing project
        updatePortfolioData('projects', portfolioData.projects.map(p => 
          p.id === editingProjectId ? newProject : p
        ))
        setEditingProjectId(null)
      } else {
        // Add new project
        updatePortfolioData('projects', [...portfolioData.projects, newProject])
      }

      // Reset form
      setCurrentProject({
        title: '',
        description: '',
        techStack: [],
        link: ''
      })
      setTechStackInput('')
    }
  }

  const editProject = (project: Project) => {
    setCurrentProject({
      title: project.title,
      description: project.description,
      techStack: project.techStack,
      link: project.link
    })
    setTechStackInput(project.techStack.join(', '))
    setEditingProjectId(project.id)
  }

  const deleteProject = (projectId: string) => {
    updatePortfolioData('projects', portfolioData.projects.filter(p => p.id !== projectId))
  }

  const savePortfolio = async () => {
    if (!user || !portfolioTitle.trim()) {
      alert('Please enter a portfolio title')
      return
    }

    setSaving(true)
    try {
      if (portfolioId) {
        // Update existing portfolio
        const { error } = await supabase
          .from('portfolios')
          .update({
            title: portfolioTitle,
            data: portfolioData,
            updated_at: new Date().toISOString()
          })
          .eq('id', portfolioId)
          .eq('user_id', user.id)

        if (error) {
          console.error('Error updating portfolio:', error)
          alert('Error saving portfolio')
        } else {
          alert('Portfolio saved successfully!')
        }
      } else {
        // Create new portfolio
        const { data, error } = await supabase
          .from('portfolios')
          .insert({
            title: portfolioTitle,
            data: portfolioData,
            user_id: user.id
          })
          .select()

        if (error) {
          console.error('Error creating portfolio:', error)
          alert('Error saving portfolio')
        } else {
          alert('Portfolio saved successfully!')
          // Optionally redirect to edit the saved portfolio
          router.push(`/builder?id=${data[0].id}`)
        }
      }
    } catch (error) {
      console.error('Error saving portfolio:', error)
      alert('Error saving portfolio')
    } finally {
      setSaving(false)
    }
  }

  const downloadAsHTML = () => {
    // Get the preview element
    const previewElement = document.getElementById('portfolio-preview')
    if (!previewElement) return

    // Create a complete HTML document
    const htmlContent = `
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${portfolioData.name || 'Portfolio'}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
        }
    </script>
</head>
<body>
    ${previewElement.innerHTML}
</body>
</html>`

    // Create and download the file
    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${portfolioData.name.replace(/\s+/g, '_').toLowerCase() || 'portfolio'}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600 dark:text-gray-400">Loading...</span>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to auth
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Portfolio Builder</h1>
              <div className="hidden sm:flex space-x-2">
                <button
                  onClick={() => setShowPreview(false)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    !showPreview
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  Editor
                </button>
                <button
                  onClick={() => setShowPreview(true)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    showPreview
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  Preview
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Portfolio title..."
                value={portfolioTitle}
                onChange={(e) => setPortfolioTitle(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              
              <button
                onClick={savePortfolio}
                disabled={saving || !portfolioTitle.trim()}
                className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg shadow-sm transition-colors"
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                ) : (
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                )}
                {saving ? 'Saving...' : (portfolioId ? 'Update Portfolio' : 'Save Portfolio')}
              </button>
              
              <button
                onClick={downloadAsHTML}
                className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-sm transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download HTML
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showPreview ? (
          /* Preview Mode */
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <PortfolioPreview data={portfolioData} />
          </div>
        ) : (
          /* Editor Mode */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="space-y-8">
              {/* Personal Information */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Personal Information</h2>
                <div className="space-y-4">
                  <InputField
                    label="Full Name"
                    value={portfolioData.name}
                    onChange={(value) => updatePortfolioData('name', value)}
                    placeholder="Enter your full name"
                    required
                  />
                  <InputField
                    label="Bio"
                    value={portfolioData.bio}
                    onChange={(value) => updatePortfolioData('bio', value)}
                    placeholder="Tell us about yourself and your professional journey..."
                    multiline
                    required
                  />
                  <InputField
                    label="Email"
                    value={portfolioData.email}
                    onChange={(value) => updatePortfolioData('email', value)}
                    placeholder="your.email@example.com"
                    type="email"
                  />
                  <InputField
                    label="Phone"
                    value={portfolioData.phone}
                    onChange={(value) => updatePortfolioData('phone', value)}
                    placeholder="+1 (555) 123-4567"
                    type="tel"
                  />
                  <InputField
                    label="Website"
                    value={portfolioData.website}
                    onChange={(value) => updatePortfolioData('website', value)}
                    placeholder="https://yourwebsite.com"
                    type="url"
                  />
                </div>
              </div>

              {/* Skills Section */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Skills</h2>
                <div className="space-y-4">
                  <div className="flex space-x-2">
                    <InputField
                      label=""
                      value={skillInput}
                      onChange={setSkillInput}
                      placeholder="Add a skill (e.g., React, Python, Design)"
                      className="flex-1"
                    />
                    <button
                      onClick={addSkill}
                      className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors self-end"
                    >
                      Add
                    </button>
                  </div>
                  
                  {portfolioData.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {portfolioData.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                        >
                          {skill}
                          <button
                            onClick={() => removeSkill(skill)}
                            className="ml-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Projects Section */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {editingProjectId ? 'Edit Project' : 'Add Project'}
                </h2>
                <div className="space-y-4">
                  <InputField
                    label="Project Title"
                    value={currentProject.title}
                    onChange={(value) => setCurrentProject(prev => ({ ...prev, title: value }))}
                    placeholder="Enter project title"
                    required
                  />
                  <InputField
                    label="Description"
                    value={currentProject.description}
                    onChange={(value) => setCurrentProject(prev => ({ ...prev, description: value }))}
                    placeholder="Describe what this project does and your role in it"
                    multiline
                    required
                  />
                  <InputField
                    label="Tech Stack"
                    value={techStackInput}
                    onChange={setTechStackInput}
                    placeholder="React, Node.js, MongoDB (comma-separated)"
                  />
                  <InputField
                    label="Project Link"
                    value={currentProject.link}
                    onChange={(value) => setCurrentProject(prev => ({ ...prev, link: value }))}
                    placeholder="https://github.com/username/project or live demo URL"
                    type="url"
                  />
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={addProject}
                      className="flex-1 px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                    >
                      {editingProjectId ? 'Update Project' : 'Add Project'}
                    </button>
                    {editingProjectId && (
                      <button
                        onClick={() => {
                          setEditingProjectId(null)
                          setCurrentProject({
                            title: '',
                            description: '',
                            techStack: [],
                            link: ''
                          })
                          setTechStackInput('')
                        }}
                        className="px-4 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Preview Section */}
            <div className="space-y-8">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Live Preview</h2>
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                  <div className="h-96 overflow-y-auto">
                    <PortfolioPreview data={portfolioData} />
                  </div>
                </div>
              </div>

              {/* Projects List */}
              {portfolioData.projects.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Your Projects</h2>
                  <div className="space-y-4">
                    {portfolioData.projects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onEdit={() => editProject(project)}
                        onDelete={() => deleteProject(project.id)}
                        isEditing={true}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Toggle Buttons */}
        <div className="sm:hidden fixed bottom-4 left-4 right-4 flex space-x-2">
          <button
            onClick={() => setShowPreview(false)}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
              !showPreview
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => setShowPreview(true)}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
              showPreview
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
            }`}
          >
            Preview
          </button>
        </div>
      </div>
    </div>
  )
}