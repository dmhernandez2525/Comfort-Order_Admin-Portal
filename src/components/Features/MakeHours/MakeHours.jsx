import React, { useState } from "react";

import "./MakeHours.scss";

class MakeHours extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      Monday: ["", ""],
      Tuesday: ["", ""],
      Wednesday: ["", ""],
      Thursday: ["", ""],
      Friday: ["", ""],
      Saturday: ["", ""],
      Sunday: ["", ""],
    };
    this.setFeatureData = this.props.setFeatureData;
    this.handleSubmit = this.handleSubmit.bind(this);
    this.update = this.update.bind(this);
  }

  handleSubmit() {
    let returnState = {};
    Object.keys(this.state).forEach((day) => {
      let data = this.state[day];
      returnState[day] = { from: data[0], to: data[0] };
    });
    this.setFeatureData(returnState);
  }

  update(day, field) {
    return (e) => {
      e.persist();
      this.setState((state) => {
        let newState = [...state[day]];
        newState[field] = e.target.value;
        return {
          [day]: newState,
        };
      });
    };
  }

  render() {
    const daysArray = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];

    const displayDaysInputs = daysArray.map((day) => {
      return (
        <div className="day-data-holder">
          <div>
            <h1>{day}</h1>
          </div>

          <input
            className="day-data"
            onChange={this.update(day, 0)}
            value={this.state[day][0]}
            placeholder="From"
          />
          <input
            className="day-data"
            onChange={this.update(day, 1)}
            value={this.state[day][1]}
            placeholder="To"
          />
        </div>
      );
    });
    return (
      <div>
        <div className="test-feature-form__header">FORM Name</div>
        <div>
          <div className="test-feature-form__main-inputs">
            <div className="days">{displayDaysInputs}</div>
          </div>
          <button onClick={this.handleSubmit}>Submit Values</button>
        </div>
      </div>
    );
  }
}

export default MakeHours;
