import './index.css'

import {Component} from 'react'

class RandomNumberGenerator extends Component {
  state = {num: 0}

  generate = () => {
    const randomNum = Math.ceil(Math.random() * 100)
    this.setState({
      num: randomNum,
    })
  }

  render() {
    const {num} = this.state

    return (
      <div className="bgContainer">
        <div className="cardContainer">
          <h1 className="heading">Random Number</h1>
          <p className="para">
            Generate a random number in the range of 0 to 100
          </p>
          <button onClick={this.generate} type="button" className="btn">
            Generate
          </button>
          <p className="num">{num}</p>
        </div>
      </div>
    )
  }
}
export default RandomNumberGenerator
