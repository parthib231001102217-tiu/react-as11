import { Box, Card, CardContent } from '@mui/material'
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'

const cards = [
  { key: 'revenue', label: 'Total revenue', icon: AccountBalanceWalletOutlinedIcon, tone: 'violet', format: (value) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, note: 'Across all orders' },
  { key: 'sales', label: 'Units sold', icon: Inventory2OutlinedIcon, tone: 'blue', format: (value) => value.toLocaleString(), note: 'Products purchased' },
  { key: 'orders', label: 'Total orders', icon: ShoppingCartOutlinedIcon, tone: 'orange', format: (value) => value.toLocaleString(), note: 'All order statuses' },
  { key: 'customers', label: 'Customers', icon: GroupsOutlinedIcon, tone: 'green', format: (value) => value.toLocaleString(), note: 'Unique customers' },
]

function KpiSummaryGrid({ metrics }) {
  return (
    <Box className="kpi-grid" aria-label="Key performance indicators">
      {cards.map(({ key, label, icon: Icon, tone, format, note }) => (
        <Card className="kpi-card" key={key} elevation={0}>
          <CardContent>
            <div className="kpi-card-top">
              <span className="kpi-label">{label}</span>
              <span className={`kpi-icon ${tone}`}><Icon fontSize="small" /></span>
            </div>
            <strong className="kpi-value">
              {key === 'revenue' && <span className="currency-sign">$</span>}
              {key === 'revenue' ? metrics[key].toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : format(metrics[key])}
            </strong>
            <div className="kpi-footnote"><span className={`kpi-trend ${tone}`}>↗</span>{note}</div>
          </CardContent>
        </Card>
      ))}
    </Box>
  )
}

export default KpiSummaryGrid
