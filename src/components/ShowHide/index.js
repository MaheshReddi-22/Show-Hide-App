// Write your code here
import {Component} from 'react'

import './index.css'

class ShowHide extends Component {
  state = {
    showFirstname: false,
    showLastName: false,
  }

  onShowlastName = () => {
    this.setState(prevState => ({showLastName: !prevState.showLastName}))
  }

  onShowFirstName = () => {
    this.setState(prevState => ({showFirstname: !prevState.showFirstname}))
  }

  render() {
    const {showFirstname, showLastName} = this.state

    return (
      <div calssName="app-container">
        <h1 calssName="heading">Show/Hide</h1>
        <div calssName="show-hide-container">
          <div calssName="name-container">
            <button
              type="button"
              calssName="show-hide-button"
              onClick={this.onShowFirstName}
            >
              Show/Hide Firstname
            </button>
            {showFirstname && <p calssName="name">Joe</p>}
          </div>
          <div calssName="name-container">
            <button
              type="button"
              calssName="show-hide-button"
              onClick={this.onShowlastName}
            >
              Show/Hide Lastname
            </button>
            {showLastName && <p calssName="name">Jonas</p>}
          </div>
        </div>
      </div>
    )
  }
}

export default ShowHide
