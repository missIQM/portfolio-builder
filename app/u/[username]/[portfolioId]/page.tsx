'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { PortfolioPreview, PortfolioData } from '@/components/PortfolioPreview'

export default function PublicPortfolio() {
  const params = useParams()
  const { portfolioId } = params
  const [portfolio, setPortfolio] = useState<{ data: PortfolioData; title: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (portfolioId) {
      fetchPortfolio()
    }
  }, [portfolioId])

  const fetchPortfolio = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('data, title')
        .eq('id', portfolioId)
        .eq('is_public', true)
        .single()

      if (error) {
        console.error('Error fetching portfolio:', error)
        setError('Portfolio not found or not public')
      } else {
        setPortfolio(data)
      }
    } catch (error) {
      console.error('Error fetching portfolio:', error)
      setError('Error loading portfolio')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600 dark:text-gray-400">Loading portfolio...</span>
        </div>
      </div>
    )
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M34 40h10v-4a6 6 0 00-10.712-3.714M34 40H14m20 0v-4a9.971 9.971 0 00-.712-3.714M14 40H4v-4a6 6 0 0110.713-3.714M14 40v-4c0-1.313.253-2.566.713-3.714m0 0A10.003 10.003 0 0124 26c4.21 0 7.813 2.602 9.288 6.286" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">Portfolio Not Found</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {error || 'The portfolio you are looking for does not exist or is not public.'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <PortfolioPreview data={portfolio.data} />
    </div>
  )
}