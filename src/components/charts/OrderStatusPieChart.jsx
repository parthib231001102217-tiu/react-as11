import { Card, CardContent } from '@mui/material'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ORDER_STATUS_CONFIG } from '../../constants/orderStatusConfig'

function OrderStatusPieChart({ data, totalOrders }) {
  return (
    <Card className="panel-card status-panel" elevation={0}>
      <CardContent>
        <div className="panel-heading">
          <div>
            <h2>Order status</h2>
            <p>Breakdown by current status</p>
          </div>
          <button className="more-button" type="button" aria-label="More chart options">···</button>
        </div>
        {totalOrders ? (
          <div className="status-chart-layout">
            <div className="pie-chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={83} paddingAngle={4} stroke="none">
                    {data.map(({ name }) => <Cell key={name} fill={ORDER_STATUS_CONFIG[name].dot} />)}
                  </Pie>
                  <Tooltip formatter={(value, name) => [`${value} orders`, name]} contentStyle={{ border: '1px solid #eceef3', borderRadius: 10 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pie-center"><strong>{totalOrders}</strong><span>Orders</span></div>
            </div>
            <div className="status-legend">
              {data.map(({ name, value }) => (
                <div className="status-legend-row" key={name}>
                  <span className="legend-name"><i style={{ backgroundColor: ORDER_STATUS_CONFIG[name].dot }} />{name}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        ) : <div className="pie-empty">No orders match these filters</div>}
      </CardContent>
    </Card>
  )
}

export default OrderStatusPieChart
