import React, { Component } from 'react'
import "./ToddoApp.css"

export default class ToddoApp extends Component {
  state= {
    input : "",
    items: []
  }
  handleChange= event =>{
   this.setState({
    input : event.target.value
   });
  } ;

  storeItems = event =>{ 
    event.preventDefault();
    const{input} = this.state; 

    this.setState({
      items : [...this.state.items,input],
      input:""
    });
  };

  deleteItems = index =>{
      const allItems = [...this.state.items]
      allItems.splice(index,1);
      this.setState({
        items : allItems
      })
  };
 editItems = (index) => {
  const newValue = prompt("Update the value:");

  if (newValue !== null && newValue.trim() !== "") {
    this.setState({
      items: this.state.items.map((item, i) =>
        i === index ? newValue : item
      )
    });
  }
};

  render() {
    const {input,items} = this.state;// destructuring 
    console.log(items);
    return (
      <div className='container'>
        <h1>Toddo App</h1>
        <form className='input-section'  onSubmit={this.storeItems}>
           <input type="text" 
                  value={input} 
                  onChange={this.handleChange} 
                  placeholder="enter text" />
        
      </form>
        <div>
            <ul>
              {items.map((data,index) =>(
                <li key={index}>{data}
                <i className="fa-solid fa-trash" 
                  onClick={ () =>  this.deleteItems(index)}></i> 
                  
                <i class="fa-solid fa-pen-to-square"
                onClick={() => this.editItems(index)}>
                
                </i>
                 </li>
              ))}
                
                          
            </ul>
        </div>
      </div>
      
    )
  }
}