import { useMemo, useState } from 'react'
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { mockOrders } from './data/mockOrdersData'
import FilterToolbar from './components/FilterToolbar'
import KpiSummaryGrid from './components/KpiSummaryGrid'
import OrderStatusPieChart from './components/charts/OrderStatusPieChart'
import RevenueSalesLineChart from './components/charts/RevenueSalesLineChart'
import RecentOrdersTable from './components/RecentOrdersTable'
import {
  filterOrders,
  getCategories,
  getKpiMetrics,
  getRevenueSalesTrend,
  getStatusDistribution,
} from './utils/analyticsHelpers'
import './App.css'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#635bff' },
    background: { default: '#f7f8fc', paper: '#ffffff' },
    text: { primary: '#1d2433', secondary: '#778096' },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
})

const initialFilters = { startDate: '', endDate: '', category: 'All', status: 'All' }

const navigation = [
  { label: 'Overview', icon: DashboardRoundedIcon, active: true },
  { label: 'Orders', icon: ShoppingBagOutlinedIcon },
  { label: 'Products', icon: Inventory2OutlinedIcon },
  { label: 'Customers', icon: PeopleAltOutlinedIcon },
  { label: 'Reports', icon: BarChartRoundedIcon },
]

function App() {
  const [filters, setFilters] = useState(initialFilters)
  const categories = useMemo(() => getCategories(mockOrders), [])
  const filteredOrders = useMemo(
    () => filterOrders(mockOrders, filters),
    [filters],
  )
  const metrics = useMemo(() => getKpiMetrics(filteredOrders), [filteredOrders])
  const trendData = useMemo(
    () => getRevenueSalesTrend(filteredOrders),
    [filteredOrders],
  )
  const statusData = useMemo(
    () => getStatusDistribution(filteredOrders),
    [filteredOrders],
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="app-shell">
        <aside className="sidebar">
          <a className="brand" href="#overview" aria-label="Orderly home">
            <span className="brand-mark"><BarChartRoundedIcon /></span>
            <span>orderly<span className="brand-period">.</span></span>
          </a>
          <p className="nav-caption">WORKSPACE</p>
          <nav className="side-nav" aria-label="Main navigation">
            {navigation.map(({ label, icon: Icon, active }) => (
              <a
                className={`nav-link${active ? ' active' : ''}`}
                href={`#${label.toLowerCase()}`}
                key={label}
                aria-current={active ? 'page' : undefined}
              >
                <Icon fontSize="small" />
                <span>{label}</span>
                {label === 'Orders' && <span className="nav-count">12</span>}
              </a>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <a className="nav-link" href="#settings">
              <SettingsOutlinedIcon fontSize="small" />
              <span>Settings</span>
            </a>
            <div className="profile-card">
              <div className="avatar">JD</div>
              <div className="profile-copy">
                <strong>Jordan Davis</strong>
                <span>Workspace admin</span>
              </div>
              <span className="profile-menu" aria-hidden="true">···</span>
            </div>
          </div>
        </aside>

        <main className="main-content" id="overview">
          <header className="topbar">
            <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
            <div className="topbar-right">
              <span className="live-indicator"><i /> Live data</span>
              <span className="topbar-date">Last updated just now</span>
              <div className="avatar avatar-small">JD</div>
            </div>
          </header>

          <div className="dashboard-content">
            <section className="page-heading">
              <div>
                <p className="eyebrow">YOUR BUSINESS AT A GLANCE</p>
                <h1>Order analytics</h1>
                <p className="page-subtitle">Track performance and understand what’s driving your sales.</p>
              </div>
              <div className="report-period"><span className="period-dot" /> All-time overview</div>
            </section>

            <FilterToolbar
              filters={filters}
              categories={categories}
              onChange={setFilters}
              onReset={() => setFilters(initialFilters)}
            />

            <KpiSummaryGrid metrics={metrics} />

            <section className="charts-grid" aria-label="Order analytics charts">
              <RevenueSalesLineChart data={trendData} />
              <OrderStatusPieChart data={statusData} totalOrders={metrics.orders} />
            </section>

            <RecentOrdersTable orders={filteredOrders} />
            <footer className="page-footer">
              <span>© 2025 Orderly Analytics</span>
              <span>Data refreshes automatically <i className="footer-dot" /></span>
            </footer>
          </div>
        </main>
      </Box>
    </ThemeProvider>
  )
}

export default App
