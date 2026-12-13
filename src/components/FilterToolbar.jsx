import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material'
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded'

function FilterToolbar({ filters, categories, onChange, onReset }) {
  const updateFilter = (key) => (event) => {
    onChange((current) => ({ ...current, [key]: event.target.value }))
  }

  return (
    <section className="filter-toolbar" aria-label="Filter orders">
      <div className="filter-title">
        <span className="filter-icon"><CalendarTodayOutlinedIcon fontSize="small" /></span>
        <div><strong>Filters</strong><span>Refine your overview</span></div>
      </div>
      <div className="filter-fields">
        <TextField
          label="Start date"
          type="date"
          size="small"
          value={filters.startDate}
          onChange={updateFilter('startDate')}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { max: filters.endDate || undefined } }}
        />
        <TextField
          label="End date"
          type="date"
          size="small"
          value={filters.endDate}
          onChange={updateFilter('endDate')}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: filters.startDate || undefined } }}
        />
        <FormControl size="small">
          <InputLabel id="category-filter-label">Category</InputLabel>
          <Select
            labelId="category-filter-label"
            value={filters.category}
            label="Category"
            onChange={updateFilter('category')}
          >
            <MenuItem value="All">All categories</MenuItem>
            {categories.map((category) => <MenuItem value={category} key={category}>{category}</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl size="small">
          <InputLabel id="status-filter-label">Status</InputLabel>
          <Select
            labelId="status-filter-label"
            value={filters.status}
            label="Status"
            onChange={updateFilter('status')}
          >
            <MenuItem value="All">All statuses</MenuItem>
            {['Completed', 'Processing', 'Pending', 'Cancelled'].map((status) => (
              <MenuItem value={status} key={status}>{status}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <Button
        className="reset-button"
        variant="text"
        startIcon={<RestartAltRoundedIcon />}
        onClick={onReset}
      >
        Reset
      </Button>
    </section>
  )
}

export default FilterToolbar
