class LibraryItem {//setting up a class for Library Items
    constructor(title, id, isAvailable) {//inititalizing the constructor for the title, id, and availability properties
        this.title = title;
        this.id = id;
        this.isAvailable = true;

    }
checkOut() {//method to check out the items
    this.isAvailable = false;
    return `${this.title} , ${this.id} has been checked out`;
}

returnItem() {//method to return the items
    this.isAvailable = true;
    return `${this.title}, ${this.id} has been returned`;
}
}


class Book extends LibraryItem {//creating a subclass for Books that extends the LibraryItem class
    constructor(title, id, isAvailable, author, genre) {//initializes the constructor for subclass Books adding the properties of author and genre
        super(title, id, isAvailable);//Accessing the parent class and methods of LibraryItem
        this.author = author;
        this.genre = genre;
    }
}

class DVD extends LibraryItem {//creating a subclass for DVDs that extends the LibraryItem class
    constructor(title, id, isAvailable, director, duration) {//initializes the constructor for the subclass DVD adding the properties of director and duration
        super(title, id, isAvailable);//Accessing the parent class and methods of LibraryItem
        this.director = director;
        this.duration = duration;
    }
}

class Magazine extends LibraryItem {//creating a subclass for Magazine tht extends the LibraryItem class
    constructor(title, id, isAvailable, issueNumber, publisher) {//initializes the constructor for the subclass Magazine adding the properties of issueNumber and publisher
        super(title, id, isAvailable);//Accessing the parent class and methods of LibraryItem
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

// Testing classes and methods
let book1 = new Book(`Animal Farm`, `ORWG001`, true, `George Orwell`, `Fiction`);
let book2 = new Book('To Kill a Mockingbird', 'LEEH001', true, 'Harper Lee', 'Fiction');
let book3 = new Book(`Wuthering Heights`, `BRON001`, true, `Emily Brontë`, `Fiction`);
let DVD1 = new DVD('Jurassic Park', 'SPIE001', true, 'Steven Spielberg', 127);
let DVD2 = new DVD('Harry Potter and the Sorcerer\'s Stone', 'CUON001', true, 'Chris Columbus', 152);
let DVD3 = new DVD(`Die Hard`, `MCTI001`, true, `John McTiernan`, 132);
let magazine1 = new Magazine('National Geographic', 'NAGE001', true, 202, 'National Geographic Partners');
let magazine2 = new Magazine('Time', 'TIME001', true, 98, 'Time USA, LLC');
let magazine3 = new Magazine(`Vogue`, `VOGU001`, true, 130, `Condé Nast`);

// Array to hold all library items
let libraryItems = [book1, book2, book3, DVD1, DVD2, DVD3, magazine1, magazine2, magazine3];

// Print all items
//console.log("All Library Items:");
//libraryItems.forEach(item => {
//     console.log(`${item.title} (${item.id}) - Available: ${item.isAvailable}`);
//});

//testing one item
//console.log(`${DVD1.title} (${DVD1.id}) - Available: ${DVD1.isAvailable}`);

//testing checkOut method
console.log(DVD1.checkOut());

//testing to see if availability changed
console.log(`${DVD1.title} (${DVD1.id}) - Available: ${DVD1.isAvailable}`);

//testing returnItem method
console.log(DVD1.returnItem());

//testing to see if availability changed again
console.log(`${DVD1.title} (${DVD1.id}) - Available: ${DVD1.isAvailable}`);













