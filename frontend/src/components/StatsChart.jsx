import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

function StatsChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="empty-chart">
        <p>No data to display yet. Start logging your sleep! 😴</p>
      </div>
    );
  }

  // Prepare chart data
  const chartData = data.map((log) => ({
    date: new Date(log.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    duration: parseFloat(log.duration.toFixed(2)),
    quality: getQualityScore(log.quality)
  }));

  return (
    <motion.div 
      className="chart-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <div className="chart">
        <h3>Sleep Duration</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="date" 
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
              label={{ value: 'Hours', angle: -90, position: 'insideLeft', fill: '#9ca3af' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #8b5cf6',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="duration" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              dot={{ fill: '#8b5cf6', r: 5 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart">
        <h3>Sleep Quality</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="date" 
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: '1px solid #8b5cf6',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Bar 
              dataKey="quality" 
              fill="#06b6d4" 
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

// Helper function to convert quality to numeric score
function getQualityScore(quality) {
  const scores = {
    terrible: 1,
    poor: 2,
    okay: 3,
    good: 4,
    excellent: 5
  };
  return scores[quality] || 3;
}

export default StatsChart;
