import { Card, CardContent } from '@mui/material'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const currency = (value) => `$${Number(value).toLocaleString('en-US', { maximumFractionDigits: 0 })}`

function RevenueSalesLineChart({ data }) {
  return (
    <Card className="panel-card revenue-panel" elevation={0}>
      <CardContent>
        <div className="panel-heading">
          <div>
            <h2>Revenue &amp; sales</h2>
            <p>Daily performance over time</p>
          </div>
          <span className="chart-period">Daily <span aria-hidden="true">⌄</span></span>
        </div>
        <div className="line-chart-wrap">
          {data.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 14, right: 4, left: 8, bottom: 0 }}>
                <CartesianGrid stroke="#eef0f5" vertical={false} />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) => new Date(`${value}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9299a9', fontSize: 11 }}
                  minTickGap={28}
                  dy={10}
                />
                <YAxis
                  yAxisId="revenue"
                  tickFormatter={currency}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9299a9', fontSize: 11 }}
                  width={55}
                />
                <YAxis yAxisId="sales" orientation="right" hide />
                <Tooltip
                  labelFormatter={(value) => new Date(`${value}T00:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  formatter={(value, name) => [name === 'Revenue' ? currency(value) : `${value} units`, name]}
                  contentStyle={{ border: '1px solid #eceef3', borderRadius: 10, boxShadow: '0 8px 24px rgba(24, 33, 54, .08)' }}
                />
                <Legend verticalAlign="top" align="right" iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 12, paddingBottom: 14 }} />
                <Line yAxisId="revenue" name="Revenue" type="monotone" dataKey="revenue" stroke="#635bff" strokeWidth={2.5} dot={false} activeDot={{ r: 5, strokeWidth: 0 }} />
                <Line yAxisId="sales" name="Sales" type="monotone" dataKey="sales" stroke="#42b9a2" strokeWidth={2.5} dot={false} activeDot={{ r: 5, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : <div className="chart-empty">No data for this date range</div>}
        </div>
      </CardContent>
    </Card>
  )
}

export default RevenueSalesLineChart
