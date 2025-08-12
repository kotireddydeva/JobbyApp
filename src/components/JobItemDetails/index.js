import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {BsFillStarFill, BsBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import {FaExternalLinkAlt} from 'react-icons/fa'

import Header from '../Header'
import SimilarJobs from '../SimilarJobs'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inProgress: 'IN PROGRESS',
  failure: 'FAILURE',
}

class JobItemDetails extends Component {
  constructor(props) {
    super(props)
    this.state = {
      apiStatus: apiStatusConstants.initial,
      jobDetails: {},
      similarJobDetails: [],
    }
  }

  componentDidMount() {
    this.getAllJobDetails()
  }

  getAllJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const jobDetails = fetchedData.job_details
      const similarJobDetails = fetchedData.similar_jobs
      const updatedJobDetails = {
        id: jobDetails.id,
        companyLogoUrl: jobDetails.company_logo_url,
        companyWebsiteUrl: jobDetails.company_website_url,
        employmentType: jobDetails.employment_type,
        jobDescription: jobDetails.job_description,
        lifeAtCompany: {
          description: jobDetails.life_at_company.description,
          imageUrl: jobDetails.life_at_company.image_url,
        },
        location: jobDetails.location,
        packagePerAnnum: jobDetails.package_per_annum,
        rating: jobDetails.rating,
        skills: jobDetails.skills.map(eachSkill => ({
          imageUrl: eachSkill.image_url,
          name: eachSkill.name,
        })),
        title: jobDetails.title,
      }

      const updatedSimilarJobDetails = similarJobDetails.map(eachJob => ({
        id: eachJob.id,
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        jobDetails: updatedJobDetails,
        similarJobDetails: updatedSimilarJobDetails,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobItemSuccess = () => {
    const {jobDetails, similarJobDetails} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
      skills,
      title,
    } = jobDetails
    return (
      <>
        <div className="job-details">
          <div className="job-card-heading">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="job-logo-img"
            />
            <div>
              <h1>{title}</h1>
              <div className="icon-container">
                <div className="rating-icon">
                  <BsFillStarFill />
                </div>
                <p>{rating}</p>
              </div>
            </div>
          </div>
          <div className="jobs-other-details">
            <div className="icon-container">
              <MdLocationOn />
              <p>{location}</p>
            </div>
            <div className="icon-container">
              <BsBriefcaseFill />
              <p>{employmentType}</p>
            </div>
            <p className="jobs-package">{packagePerAnnum}</p>
          </div>
          <hr />
          <div className="job-description-container">
            <h1 className="jobs-description">Description</h1>
            <a href={companyWebsiteUrl} className="website-link">
              Visit <FaExternalLinkAlt />
            </a>
          </div>
          <p>{jobDescription}</p>
          <h1>Skills</h1>
          <ul className="skills-container">
            {skills.map(eachSkill => (
              <li className="skill-details" key={eachSkill.name}>
                <img
                  src={eachSkill.imageUrl}
                  alt={eachSkill.name}
                  className="skill-img"
                />
                <p>{eachSkill.name}</p>
              </li>
            ))}
          </ul>
          <div className="life-at-company">
            <div className="life-at-company-text">
              <h1>Life at Company</h1>
              <p>{lifeAtCompany.description}</p>
            </div>
            <img
              src={lifeAtCompany.imageUrl}
              alt="life at company"
              className="life-at-company-img"
            />
          </div>
        </div>
        <h1>Similar Jobs</h1>
        <ul className="similar-list">
          {similarJobDetails.map(eachJob => (
            <SimilarJobs similarjobDetails={eachJob} key={eachJob.id} />
          ))}
        </ul>
      </>
    )
  }

  renderJobItemFailure = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for.</p>
      <button
        type="button"
        className="submit-button"
        onClick={this.getAllJobDetails}
      >
        Retry
      </button>
    </div>
  )

  renderJobItemContent = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobItemSuccess()
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.failure:
        return this.renderJobItemFailure()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="job-details-container">
          {this.renderJobItemContent()}
        </div>
      </>
    )
  }
}
export default JobItemDetails
