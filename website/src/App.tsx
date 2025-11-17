import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Vortex } from './components/ui/vortex'
import { StatsChart } from './components/landing/StatsChart'
import { ThemeToggle } from './components/ThemeToggle'
import { useTheme } from './contexts/ThemeContext'
import BackgroundBoxesDemo from './components/landing/BackgroundBoxesDemo'
import UIShowcase from './pages/UIShowcase'
import BackgroundShowcase from './pages/BackgroundShowcase'
import './App.css'

function App() {
  const { theme } = useTheme()
  const [currentPage, setCurrentPage] = useState<'home' | 'ui' | 'background'>('home')
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalGauges: 0,
    totalVotes: 0,
    totalVoteWeight: '0',
  })

  useEffect(() => {
    // Fetch stats from API
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:8080/v1/graphql', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-hasura-admin-secret': 'testing',
          },
          body: JSON.stringify({
            query: `
              query GetLandingStats {
                totalUsers: User_aggregate {
                  aggregate {
                    count
                  }
                }
                totalGauges: Gauge_aggregate {
                  aggregate {
                    count
                    sum {
                      totalWeight
                    }
                  }
                }
                totalVotes: Vote_aggregate {
                  aggregate {
                    count
                  }
                }
              }
            `,
          }),
        })
        const data = await response.json()
        if (data.data) {
          setStats({
            totalUsers: data.data.totalUsers?.aggregate?.count || 0,
            totalGauges: data.data.totalGauges?.aggregate?.count || 0,
            totalVotes: data.data.totalVotes?.aggregate?.count || 0,
            totalVoteWeight: data.data.totalGauges?.aggregate?.sum?.totalWeight || '0',
          })
        }
      } catch (error) {
        console.error('Error fetching stats:', error)
      }
    }
    fetchStats()
  }, [])

  const formatNumber = (num: string | number) => {
    const n = typeof num === 'string' ? BigInt(num) : BigInt(num)
    const divisor = BigInt(10 ** 18)
    const wholePart = n / divisor
    const decimalValue = Number(wholePart)
    if (decimalValue === 0) return '0'
    if (decimalValue < 1000) return decimalValue.toFixed(2)
    if (decimalValue < 1000000) return (decimalValue / 1000).toFixed(2) + 'K'
    return (decimalValue / 1000000).toFixed(2) + 'M'
  }

  if (currentPage === 'ui') {
    return <UIShowcase onNavigateHome={() => setCurrentPage('home')} />
  }

  if (currentPage === 'background') {
    return <BackgroundShowcase onNavigateHome={() => setCurrentPage('home')} />
  }

  const backgroundContent = (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent"
            >
              🗳️ Aerodrome Analytics
            </motion.div>
            <div className="flex gap-6 items-center">
              <a 
                href="/dashboard.html" 
                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                Dashboard
              </a>
              <a 
                href="/dashboard.html#current-voting" 
                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                Current Voting
              </a>
              <a 
                href="/dashboard.html#trends" 
                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                Trends
              </a>
              <button
                onClick={() => setCurrentPage('ui')}
                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                UI/UX
              </button>
              <button
                onClick={() => setCurrentPage('background')}
                className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                Background
              </button>
              {currentPage !== 'home' && (
                <button
                  onClick={() => setCurrentPage('home')}
                  className="text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                >
                  Home
                </button>
              )}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      {/* Background Boxes Demo Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <BackgroundBoxesDemo />
          </motion.div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="pt-8 pb-24 px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-[22px] max-w-5xl mx-auto p-10 sm:p-16 bg-white/95 dark:bg-slate-900/95 shadow-2xl dark:shadow-2xl dark:shadow-blue-900/30 border border-slate-200/50 dark:border-slate-800/50"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                Aerodrome
              </span>
              <br />
              <span className="text-slate-800 dark:text-slate-100">Voting Analytics</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
              Real-time insights into Aerodrome governance and voting patterns. Track votes, analyze trends, and monitor gauge performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/dashboard.html"
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Explore Dashboard →
              </a>
              <a
                href="/dashboard.html#current-voting"
                className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-xl border-2 border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all transform hover:scale-105"
              >
                View Current Voting
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Platform Statistics
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Real-time metrics from the Aerodrome voting ecosystem
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { value: stats.totalUsers.toLocaleString(), label: 'Total Voters', icon: '👥', color: 'from-blue-500 to-cyan-500' },
              { value: stats.totalGauges.toLocaleString(), label: 'Active Gauges', icon: '📊', color: 'from-purple-500 to-pink-500' },
              { value: stats.totalVotes.toLocaleString(), label: 'Total Votes', icon: '🗳️', color: 'from-green-500 to-emerald-500' },
              { value: formatNumber(stats.totalVoteWeight), label: 'Total Vote Weight', icon: '⚖️', color: 'from-orange-500 to-red-500' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-[22px] p-8 bg-white/95 dark:bg-slate-900/95 shadow-xl dark:shadow-xl dark:shadow-blue-900/20 hover:shadow-2xl dark:hover:shadow-2xl transition-all hover:scale-105 border border-slate-200/50 dark:border-slate-800/50 group"
              >
                <div className={`text-5xl mb-4 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-slate-900 dark:text-white mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-slate-600 dark:text-slate-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Chart Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <StatsChart />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-slate-50/50 dark:bg-slate-900/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Powerful Analytics Features
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Everything you need to understand and analyze Aerodrome governance
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '📊',
                title: 'Real-time Dashboard',
                description: 'Monitor voting activity, gauge performance, and platform metrics in real-time with live updates and comprehensive visualizations.',
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                icon: '👥',
                title: 'Voter Analytics',
                description: 'Track top voters, voting patterns, and individual voter profiles with detailed insights and historical data analysis.',
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                icon: '💰',
                title: 'Bribe Tracking',
                description: 'Analyze bribe deposits, claims, and reward distributions across all gauges with transparent reporting and analytics.',
                gradient: 'from-green-500 to-emerald-500'
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="rounded-[22px] p-10 bg-white/95 dark:bg-slate-900/95 shadow-xl dark:shadow-xl dark:shadow-blue-900/20 transition-all hover:scale-105 hover:shadow-2xl dark:hover:shadow-2xl border border-slate-200/50 dark:border-slate-800/50 group"
              >
                <div className={`text-6xl mb-6 bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform inline-block`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[22px] max-w-4xl mx-auto p-12 sm:p-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 shadow-2xl dark:shadow-2xl dark:shadow-blue-900/30 border border-blue-200/50 dark:border-slate-700/50"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              Ready to Explore?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
              Dive deep into Aerodrome voting analytics and governance insights. Start exploring the data that powers decentralized decision-making.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/dashboard.html"
                className="px-10 py-5 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
              >
                View Dashboard →
              </a>
              <a
                href="/dashboard.html#trends"
                className="px-10 py-5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl border-2 border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all transform hover:scale-105 text-lg"
              >
                Explore Trends
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gradient Waves Section */}
      <section className="relative w-full h-80 overflow-hidden mt-20">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
          {[...Array(4)].map((_, i) => (
            <motion.path
              key={i}
              d={`M0,${200 + i * 30} Q300,${150 + i * 30} 600,${200 + i * 30} T1200,${200 + i * 30} L1200,400 L0,400 Z`}
              fill={`rgba(${99 + i * 20}, ${102 + i * 15}, ${241 - i * 30}, ${0.4 - i * 0.08})`}
              className="dark:opacity-80"
              animate={{
                d: [
                  `M0,${200 + i * 30} Q300,${150 + i * 30} 600,${200 + i * 30} T1200,${200 + i * 30} L1200,400 L0,400 Z`,
                  `M0,${200 + i * 30} Q300,${250 + i * 30} 600,${200 + i * 30} T1200,${200 + i * 30} L1200,400 L0,400 Z`,
                  `M0,${200 + i * 30} Q300,${150 + i * 30} 600,${200 + i * 30} T1200,${200 + i * 30} L1200,400 L0,400 Z`,
                ],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center z-10">
            <p className="text-slate-700 dark:text-white font-bold text-xl mb-2">
              Powered by Envio HyperIndex
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Aerodrome Voting Analytics
            </p>
          </div>
        </div>
      </section>
    </>
  )

  // Conditionally render Vortex background only in dark mode
  if (theme === 'dark') {
    return (
      <Vortex
        backgroundColor="black"
        baseHue={217}
        className="min-h-screen w-full"
        containerClassName="min-h-screen w-full"
      >
        {backgroundContent}
      </Vortex>
    )
  }

  // Light mode with gradient background
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {backgroundContent}
    </div>
  )
}

export default App
