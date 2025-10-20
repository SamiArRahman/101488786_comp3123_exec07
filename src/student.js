import React from "react";
import PropTypes from "prop-types";

class Student extends React.Component{
    static defaultProps ={

        lnm: "No Last name",
        result: "No result",
        city: "Toronto"

    }

    constructor(props){
        super(props)
    }

    render(){
        return(
            <>
            <h2>Welcome to FullStack Development - I</h2>
            <h3>React JS Programming Week09 Lab Exercise</h3>
            <p>{JSON.stringify(this.props)}</p>
            <p>101488786</p>
            <p>Student First Name: {this.props.fnm}</p>
            <p>Student Last Name: {this.props.lnm}</p>
            <p>George Brown College, {this.props.city}</p>
            </>
        )
    }
}

Student.propTypes = {
    sid:PropTypes.number,
    fnm:PropTypes.string.isRequired,
    lnm:PropTypes.string.isRequired,
    result:PropTypes.string.isRequired,
    city:PropTypes.string,
}
export default Student