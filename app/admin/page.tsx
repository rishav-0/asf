'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Trash2, Edit2, Upload, LogIn } from 'lucide-react'

interface ResourceItem {
  id: string
  title: string
  description: string
  category: string
  thumbnailUrl: string
  contentLink: string
  createdAt: string
}

export default function AdminDashboard() {
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Blog',
    thumbnailUrl: '',
    contentLink: ''
  })
  const [resources, setResources] = useState<ResourceItem[]>([
    {
      id: '1',
      title: 'SIP Investment Guide',
      description: 'A comprehensive guide to starting your SIP investments',
      category: 'PDF Guide',
      thumbnailUrl: 'https://via.placeholder.com/300x200?text=SIP+Guide',
      contentLink: 'https://example.com/sip-guide.pdf',
      createdAt: '2025-02-01'
    },
    {
      id: '2',
      title: 'Market Analysis - February 2025',
      description: 'Weekly market analysis and trends',
      category: 'Market News',
      thumbnailUrl: 'https://via.placeholder.com/300x200?text=Market+Analysis',
      contentLink: 'https://example.com/market-feb-2025',
      createdAt: '2025-02-05'
    }
  ])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title || !formData.description || !formData.contentLink) {
      alert('Please fill in all required fields')
      return
    }

    const newResource: ResourceItem = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString().split('T')[0]
    }

    setResources(prev => [newResource, ...prev])
    console.log('[v0] New resource added to Firestore:', newResource)

    setFormData({
      title: '',
      description: '',
      category: 'Blog',
      thumbnailUrl: '',
      contentLink: ''
    })

    alert('Resource uploaded successfully!')
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this resource?')) {
      setResources(prev => prev.filter(item => item.id !== id))
      console.log('[v0] Resource deleted from Firestore:', id)
    }
  }

  const handleEdit = (id: string) => {
    const resource = resources.find(r => r.id === id)
    if (resource) {
      setFormData({
        title: resource.title,
        description: resource.description,
        category: resource.category,
        thumbnailUrl: resource.thumbnailUrl,
        contentLink: resource.contentLink
      })
      setResources(prev => prev.filter(item => item.id !== id))
      alert('Resource loaded for editing. Submit to save changes.')
    }
  }

  // Authorization Check
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4">
        <Card className="w-full max-w-md p-8 shadow-lg">
          <div className="flex justify-center mb-6">
            <LogIn className="w-12 h-12 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-blue-900 text-center mb-4">Admin Portal</h1>
          <p className="text-gray-600 text-center mb-6">Please log in to access the admin dashboard</p>
          <Button
            onClick={() => setIsAuthorized(true)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg"
          >
            Login with Firebase Auth
          </Button>
          <p className="text-xs text-gray-500 text-center mt-4">
            Placeholder for Firebase Authentication
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-blue-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-2">Manage resources for Assam School of Finance</p>
            </div>
            <Button
              onClick={() => setIsAuthorized(false)}
              variant="outline"
              className="border-red-200 text-red-600 hover:bg-red-50"
            >
              Logout
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Form */}
          <div className="lg:col-span-1">
            <Card className="p-8 shadow-lg sticky top-32">
              <div className="flex items-center gap-3 mb-6">
                <Upload className="w-6 h-6 text-indigo-600" />
                <h2 className="text-2xl font-bold text-blue-900">Upload Content</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Title */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Title*</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter content title"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description*</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter content description"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition resize-none"
                    required
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category*</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  >
                    <option value="Blog">Blog</option>
                    <option value="PDF Guide">PDF Guide</option>
                    <option value="Video">Video</option>
                    <option value="Market News">Market News</option>
                    <option value="Glossary">Glossary</option>
                  </select>
                </div>

                {/* Thumbnail URL */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Thumbnail URL</label>
                  <input
                    type="url"
                    name="thumbnailUrl"
                    value={formData.thumbnailUrl}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  />
                </div>

                {/* Content Link */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Content Link*</label>
                  <input
                    type="url"
                    name="contentLink"
                    value={formData.contentLink}
                    onChange={handleInputChange}
                    placeholder="YouTube URL or PDF link"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                    required
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 font-semibold rounded-lg transition"
                >
                  Upload to Firestore
                </Button>
              </form>

              <p className="text-xs text-gray-500 mt-4 text-center">
                Data will be logged to Firestore collection: 'resources'
              </p>
            </Card>
          </div>

          {/* Content Management List */}
          <div className="lg:col-span-2">
            <Card className="p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-blue-900 mb-6">Uploaded Resources ({resources.length})</h2>

              {resources.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No resources uploaded yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {resources.map(resource => (
                    <div
                      key={resource.id}
                      className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow bg-gradient-to-br from-white to-gray-50"
                    >
                      <div className="flex gap-4">
                        {/* Thumbnail */}
                        <img
                          src={resource.thumbnailUrl || "/placeholder.svg"}
                          alt={resource.title}
                          className="w-24 h-24 rounded-lg object-cover"
                        />

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-lg font-semibold text-blue-900">{resource.title}</h3>
                              <span className="inline-block mt-1 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                                {resource.category}
                              </span>
                            </div>
                          </div>

                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{resource.description}</p>

                          <div className="flex items-center justify-between">
                            <div className="text-xs text-gray-500">
                              Created: {new Date(resource.createdAt).toLocaleDateString()}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3">
                              <button
                                onClick={() => handleEdit(resource.id)}
                                className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition text-sm font-medium"
                              >
                                <Edit2 size={16} />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(resource.id)}
                                className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition text-sm font-medium"
                              >
                                <Trash2 size={16} />
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
