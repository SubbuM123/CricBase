import React from 'react'
import FormatChart from '../components/FormatChart'

const FormatChartPage: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Wins per Format</h1>
      <FormatChart />
    </div>
  )
}

export default FormatChartPage
