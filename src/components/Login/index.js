import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', submitStatus: false, errorMsg: ''}

  handleUsername = event => {
    this.setState({username: event.target.value})
  }

  handlePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 7})

    const {history} = this.props
    console.log(history)
    history.replace('/')
  }

  onSumbitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.showFailureText(data.error_msg)
    }
  }

  showFailureText = error => {
    this.setState({
      submitStatus: true,
      errorMsg: error,
    })
  }

  render() {
    const {username, password, errorMsg, submitStatus} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="app-container">
        <div className="login-page">
          <form className="form-container" onSubmit={this.onSumbitForm}>
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
            />
            <label htmlFor="username" className="form-headings">
              USERNAME
            </label>
            <input
              type="text"
              id="username"
              value={username}
              placeholder="Username"
              className="input-field"
              onChange={this.handleUsername}
            />
            <label htmlFor="password" className="form-headings">
              PASSWORD
            </label>
            <input
              type="password"
              id="password"
              value={password}
              placeholder="Password"
              className="input-field"
              onChange={this.handlePassword}
            />
            <button type="submit" className="submit-button">
              Login
            </button>
            {submitStatus && <p className="error-message">*{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}

export default Login
