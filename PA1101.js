//Global scope

let libraryname = "Kimberley Library"
class Book {
    

    constructor( name, brand, color){

        this.brand = brand;
        this.name = name;
        this.color = color;
    }
    drive(){
        console.log()

    }

}



//Local Scope

class Book {
    
    constructor( name, brand, color){

        this.brand = brand;
        this.name = name;
        this.color = color;
    }
    BookName(){
        let bookname = "The lion king."
    }

}

