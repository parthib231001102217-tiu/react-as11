import { useMemo, useState } from 'react'
import {
  Card,
  CardContent,
  Chip,
  IconButton,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from '@mui/material'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import SortRoundedIcon from '@mui/icons-material/SortRounded'
import { ORDER_STATUS_CONFIG } from '../constants/orderStatusConfig'

const formatDate = (date) => new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

function RecentOrdersTable({ orders }) {
  const [search, setSearch] = useState('')
  const [sortDirection, setSortDirection] = useState('desc')

  const visibleOrders = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...orders]
      .filter((order) =>
        [order.orderId, order.customerName, order.customerEmail, order.category, order.status]
          .some((value) => value.toLowerCase().includes(query)),
      )
      .sort((a, b) => {
        const byDate = a.orderDate.localeCompare(b.orderDate)
        return sortDirection === 'desc' ? -byDate : byDate
      })
      .slice(0, 8)
  }, [orders, search, sortDirection])

  return (
    <Card className="panel-card orders-panel" elevation={0}>
      <CardContent>
        <div className="orders-heading">
          <div className="panel-heading">
            <div>
              <h2>Recent orders</h2>
              <p>Stay up to date with your latest transactions</p>
            </div>
            <span className="orders-count">{orders.length} orders</span>
          </div>
          <TextField
            className="orders-search"
            size="small"
            placeholder="Search orders"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            slotProps={{
              htmlInput: { 'aria-label': 'Search orders' },
              input: {
                startAdornment: <InputAdornment position="start"><SearchRoundedIcon fontSize="small" /></InputAdornment>,
              },
            }}
          />
        </div>
        <TableContainer className="orders-table-wrap">
          <Table size="small" aria-label="Recent orders">
            <TableHead>
              <TableRow>
                <TableCell>Order ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>
                  <button
                    className="table-sort"
                    type="button"
                    onClick={() => setSortDirection((direction) => direction === 'desc' ? 'asc' : 'desc')}
                    aria-label={`Sort by date ${sortDirection === 'desc' ? 'ascending' : 'descending'}`}
                  >
                    Date <SortRoundedIcon fontSize="inherit" />
                  </button>
                </TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {visibleOrders.map((order) => {
                const status = ORDER_STATUS_CONFIG[order.status]
                return (
                  <TableRow hover key={order.orderId}>
                    <TableCell><span className="order-id">{order.orderId}</span></TableCell>
                    <TableCell>
                      <div className="customer-cell">
                        <span className="customer-avatar">{order.customerName.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>
                        <span className="customer-copy"><strong>{order.customerName}</strong><small>{order.customerEmail}</small></span>
                      </div>
                    </TableCell>
                    <TableCell><span className="category-text">{order.category}</span></TableCell>
                    <TableCell><span className="date-text">{formatDate(order.orderDate)}</span></TableCell>
                    <TableCell align="right"><strong className="amount-text">${order.orderAmount.toFixed(2)}</strong></TableCell>
                    <TableCell>
                      <Chip
                        className="status-chip"
                        label={<span><i style={{ backgroundColor: status.dot }} />{order.status}</span>}
                        size="small"
                        sx={{ color: status.color, backgroundColor: status.background }}
                      />
                    </TableCell>
                  </TableRow>
                )
              })}
              {!visibleOrders.length && (
                <TableRow><TableCell className="empty-orders" colSpan={6}>No orders match your filters or search.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <div className="table-footer">
          <span>Showing <strong>{visibleOrders.length}</strong> of <strong>{orders.length}</strong> orders</span>
          <IconButton
            size="small"
            aria-label="Scroll to top of orders"
            onClick={() => document.querySelector('.orders-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            <span className="table-footer-arrow">↑</span>
          </IconButton>
        </div>
      </CardContent>
    </Card>
  )
}

export default RecentOrdersTable
