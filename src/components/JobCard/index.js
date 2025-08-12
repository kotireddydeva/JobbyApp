import {Link} from 'react-router-dom'
import {BsFillStarFill, BsBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import './index.css'

const JobCard = props => {
  const {jobDetails} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDetails
  return (
    <li>
      <Link to={`/jobs/${id}`} className="job-card-link">
        <div className="job-card">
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
          <h1 className="jobs-description">Description</h1>
          <p>{jobDescription}</p>
        </div>
      </Link>
    </li>
  )
}
export default JobCard
