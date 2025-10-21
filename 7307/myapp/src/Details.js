import React ,{Component} from 'react';
class Details extends Component{
    constructor(props){
        super(props);
        this.state={name:this.props.name,age:this.props.age};
    }
    render(){
        return(
            <div>
                <h1>Name:{this.state.name}</h1>
                <h2>Age:{this.state.age}</h2>
            </div>
        )
    }

}
export default Details;



//same code without state

// import React ,{Component} from 'react';
// class Details extends Component{
//     render(){
//         return(
//             <div>
//                 <h1>Name:{this.props.name}</h1>
//                 <h2>Age:{this.props.age}</h2>
//             </div>
//         )
//     }
// }
// export default Details;
