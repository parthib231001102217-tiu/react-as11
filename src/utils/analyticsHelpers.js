import { ORDER_STATUSES } from '../constants/orderStatusConfig.js'

export function getCategories(orders) {
  return [...new Set(orders.map((order) => order.category))].sort((a, b) =>
    a.localeCompare(b),
  )
}

export function filterOrders(orders, filters) {
  return orders.filter((order) => {
    const matchesStart = !filters.startDate || order.orderDate >= filters.startDate
    const matchesEnd = !filters.endDate || order.orderDate <= filters.endDate
    const matchesCategory =
      filters.category === 'All' || order.category === filters.category
    const matchesStatus = filters.status === 'All' || order.status === filters.status

    return matchesStart && matchesEnd && matchesCategory && matchesStatus
  })
}

export function getKpiMetrics(orders) {
  const totals = orders.reduce(
    (metrics, order) => {
      metrics.revenue += order.orderAmount
      metrics.sales += order.unitsSold
      metrics.orders += 1
      metrics.customers.add(order.customerEmail.toLowerCase())
      return metrics
    },
    { revenue: 0, sales: 0, orders: 0, customers: new Set() },
  )

  return {
    revenue: totals.revenue,
    sales: totals.sales,
    orders: totals.orders,
    customers: totals.customers.size,
  }
}

export function getRevenueSalesTrend(orders) {
  const byDate = new Map()

  for (const order of orders) {
    const day = byDate.get(order.orderDate) ?? {
      date: order.orderDate,
      revenue: 0,
      sales: 0,
    }
    day.revenue += order.orderAmount
    day.sales += order.unitsSold
    byDate.set(order.orderDate, day)
  }

  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date))
}

export function getStatusDistribution(orders) {
  const counts = new Map(ORDER_STATUSES.map((status) => [status, 0]))

  for (const order of orders) {
    counts.set(order.status, (counts.get(order.status) ?? 0) + 1)
  }

  return ORDER_STATUSES.map((status) => ({ name: status, value: counts.get(status) }))
}
