import {BsFillStarFill, BsBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'

import './index.css'

const SimilarJobs = props => {
  const {similarjobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = similarjobDetails
  return (
    <li className="similar-job-card">
      <div className="job-card-heading">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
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
      <h1 className="jobs-description">Description</h1>
      <p>{jobDescription}</p>
      <div className="jobs-other-details">
        <div className="icon-container">
          <MdLocationOn />
          <p>{location}</p>
        </div>
        <div className="icon-container">
          <BsBriefcaseFill />
          <p>{employmentType}</p>
        </div>
      </div>
    </li>
  )
}
export default SimilarJobs
