import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const FilterGroup = props => {
  const {onSalaryRangeSelect, onEmpTypeSelect} = props

  const getEmploymentTypeInput = employmentTypeDetails => {
    const {employmentTypeId, label} = employmentTypeDetails
    const handleEmpTypeRange = () => {
      onEmpTypeSelect(employmentTypeId)
    }
    return (
      <>
        <input
          type="checkbox"
          id={employmentTypeId}
          value={employmentTypeId}
          onChange={handleEmpTypeRange}
        />
        <label htmlFor={employmentTypeId}>{label}</label>
      </>
    )
  }

  const getEmploymentType = () => (
    <ul className="filter-list">
      {employmentTypesList.map(eachType => (
        <li key={eachType.employmentTypeId}>
          {getEmploymentTypeInput(eachType)}
        </li>
      ))}
    </ul>
  )

  const getSalaryInput = salaryRangeDetails => {
    const {salaryRangeId, label} = salaryRangeDetails
    const handleSalaryrange = () => {
      onSalaryRangeSelect(salaryRangeId)
    }
    return (
      <>
        <input
          type="radio"
          id={salaryRangeId}
          value={salaryRangeId}
          name="salary"
          onChange={handleSalaryrange}
        />
        <label htmlFor={salaryRangeId}>{label}</label>
      </>
    )
  }

  const getSalaryRange = () => (
    <ul className="filter-list">
      {salaryRangesList.map(eachType => (
        <li key={eachType.salaryRangeId}>{getSalaryInput(eachType)}</li>
      ))}
    </ul>
  )

  return (
    <div>
      <h1 className="filter-group-heading">Type of Employment</h1>
      {getEmploymentType()}
      <hr />
      <h1 className="filter-group-heading">Salary Range</h1>
      {getSalaryRange()}
    </div>
  )
}
export default FilterGroup
