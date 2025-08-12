import {Component} from 'react'
import Cookies from 'js-cookie'

import './index.css'

class Profile extends Component {
  state = {name: '', profileImageUrl: '', shortBio: '', isProfileFailed: true}

  componentDidMount() {
    this.getProfileData()
  }

  getProfileData = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const profileDetails = data.profile_details
      this.setState({
        name: profileDetails.name,
        profileImageUrl: profileDetails.profile_image_url,
        shortBio: profileDetails.short_bio,
        isProfileFailed: false,
      })
    } else {
      this.setState({isProfileFailed: true})
    }
  }

  render() {
    const {name, profileImageUrl, shortBio, isProfileFailed} = this.state

    return (
      <>
        {isProfileFailed ? (
          <div className="profile-failed-container">
            <button
              type="button"
              className="submit-button"
              onClick={this.getProfileData}
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="profile-container">
            <img src={profileImageUrl} alt="profile" className="profile-pic" />
            <h1 className="profile-title">{name}</h1>
            <p className="profile-bio">{shortBio}</p>
          </div>
        )}
      </>
    )
  }
}

export default Profile
