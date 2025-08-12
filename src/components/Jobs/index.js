import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {FaSearch} from 'react-icons/fa'

import Header from '../Header'
import FilterGroup from '../FilterGroup'
import Profile from '../Profile'
import JobCard from '../JobCard'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inProgress: 'IN PROGRESS',
  failure: 'FAILURE',
}

class Jobs extends Component {
  state = {
    jobsData: [],
    searchInput: '',
    minimumPackage: '',
    apiStatus: apiStatusConstants.initial,
    employmentType: [],
  }

  componentDidMount() {
    this.getJobsData()
  }

  getJobsData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const {searchInput, minimumPackage, employmentType} = this.state

    const employmentTypeInput = employmentType.join(',')

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentTypeInput}&minimum_package=${minimumPackage}&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.jobs.map(eachJob => ({
        id: eachJob.id,
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))

      this.setState({
        jobsData: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  handleSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  renderLoader = () => (
    <div className='loader-container' data-testid='loader'>
      <Loader type='ThreeDots' color='#ffffff' height='50' width='50' />
    </div>
  )

  renderJobSuccess = () => {
    const {jobsData} = this.state
    return (
      <>
        {jobsData.length > 0 ? (
          <ul className='jobs-list'>
            {jobsData.map(eachJob => (
              <JobCard jobDetails={eachJob} key={eachJob.id} />
            ))}
          </ul>
        ) : (
          <div className='failure-container'>
            <img
              src='https://assets.ccbp.in/frontend/react-js/no-jobs-img.png'
              alt='no jobs'
              className='failure-img'
            />
            <h1>No Jobs Found</h1>
            <p>We could not find any jobs. Try other filters.</p>
          </div>
        )}
      </>
    )
  }

  renderJobFailure = () => (
    <div className='failure-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/failure-img.png'
        alt='failure view'
        className='failure-img'
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for.</p>
      <button
        type='button'
        className='submit-button'
        onClick={this.getJobsData}
      >
        Retry
      </button>
    </div>
  )

  renderContent = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobSuccess()
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.failure:
        return this.renderJobFailure()
      default:
        return null
    }
  }

  onSalaryRangeSelect = packageId => {
    this.setState({minimumPackage: packageId}, this.getJobsData)
  }

  onEmpTypeSelect = empTypeId => {
    this.setState(
      prev => ({
        employmentType: prev.employmentType.includes(empTypeId)
          ? prev.employmentType.filter(itemId => itemId !== empTypeId)
          : [...prev.employmentType, empTypeId],
      }),
      this.getJobsData,
    )
  }

  render() {
    const {searchInput} = this.state
    return (
      <>
        <Header />
        <div className='jobs-container'>
          <div className='left-side-bar'>
            <Profile />
            <hr />
            <FilterGroup
              onSalaryRangeSelect={this.onSalaryRangeSelect}
              onEmpTypeSelect={this.onEmpTypeSelect}
            />
          </div>
          <div className='right-side-bar'>
            <div className='searc-bar'>
              <input
                type='search'
                placeholder='Search'
                value={searchInput}
                className='search-field'
                onChange={this.handleSearchInput}
              />
              <button
                type='button'
                data-testid='searchButton'
                className='search-button'
                onClick={this.getJobsData}
              >
                <FaSearch />
              </button>
            </div>
            {this.renderContent()}
          </div>
        </div>
      </>
    )
  }
}
export default Jobs
