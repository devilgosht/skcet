import React, { Component } from 'react'

export class Class extends Component {
  constructor() {
        super();
        this.state ={count : 0};
    }
//lifecycle of class based components
    componentDidMount() {
        this.time = setInterval(() => {
            this.setState({count: this.state.count+1});
        }, 1000);
        //console.log("component create and data fectched successfully")
    }
    componentDidUpdate(){
        console.log("component updated")
    }
    componentWillUnmount(){
        console.log("component deleted")
        clearInterval(this.timer);
    }
    inc=()=> {
        this.setState({ count: this.state.count+1 });
    };

    render (){
        //console.log("rendering Ui")
        return (
        <div>
            <h1> Count : {this.state.count} </h1>
            <button onClick={this.inc}>Click me</button>
        </div>
        );
    }
}

export default Class;