//Introduction to Classes
/*JavaScript is an object-oriented programming (OOP) language we can use to model real-world items. In this lesson, you will learn how to make classes. 
Classes are a tool that developers use to quickly produce similar objects. 
Take, for example, an object representing a dog named halley. This dog’s name (a key) is "Halley" (a value) and has a behavior 
(another key) of 0 (another value). We create the halley object below:*/
let halley = {
    _name: 'Halley',
    _behavior: 0,
    
    get name() {
      return this._name;
    },
    
    get behavior() {
      return this._behavior;
    },
      
    incrementBehavior() {
      this._behavior++;
    }
  }
  
  