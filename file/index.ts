 class Users{
   
     public id:number;
   private name :string;
   private email:string;
   private isActive:boolean;


   constructor(id:number,name:string,email:string,isActive:boolean){
    this.id=id;
    this.name=name;
    this.email=email;
    this.isActive=isActive;
   }
   public setName(name:string){
    if(!name.trim()){
        throw new Error("Name is Rquried");
    }
    this.name=name;
   }
   public setEmail(email:string){
    if(!email.trim()){
        throw new Error("Email is Rquried");
    }
    this.email=email;
   }
   public setIsActive(isActive:boolean){
    this.isActive=isActive;
   }
   public getName():string{
    return this.name;
   }
   public getEmail():string{
    return this.email;
   }
   public getIsActive():boolean{
    return this.isActive;
   }            

 }
 class Book<T> {
  private title: string;
  private nameOfAuthor: string;
  private relaseDate: Number;
  protected isAvaiable: boolean;

  constructor(
    title: string,
    nameOfAuthor: string,
    relaseDate: Number,
    isAvaiable: boolean
  ) {
    (this.title = title),
      (this.nameOfAuthor = nameOfAuthor),
      (this.relaseDate = relaseDate);
    this.isAvaiable = isAvaiable;
  }

  public SetTile(title: string) {
    if (!title.trim()) {
      throw new Error("Title is Rquried");
    }
    this.title = title;
  }
  public SetAuthor(nameOfAuthor: string) {
    if (!nameOfAuthor.trim()) {
      throw new Error("Author is Rquried");
    }
    this.nameOfAuthor = nameOfAuthor;
  }
  public SetRelaseDate(relaseDate: Number) {
    if (!relaseDate) {
      throw new Error("Relase Date is Rquried");
    }
    this.relaseDate = relaseDate;
  }
  public SetIsAvaiable(isAvaiable: boolean) {
    this.isAvaiable = isAvaiable;
  }
  public borrowBook(name: string) {
    if (this.isAvaiable) {
      console.log(`${name} borrowed the book ${this.title}`);
      this.isAvaiable = false;
    } else {
      console.log(`Sorry, the book ${this.title} is currently not available.`);
    }
  }
  public getTitle(): string {
    return this.title;
  }
  public getAuthor(): string {
    return this.nameOfAuthor;
  }
  public getRelaseDate(): Number {
    return this.relaseDate;
  }
  public getIsAvaiable(): boolean {
    return this.isAvaiable;
  }

  public getInfo(): string {
    return `${this.title}`;
  }
}



class Students<T> extends Users {

     private BorrowedBooks: Book<T>[] = [];

      constructor(id: number, name: string, email: string, isActive: boolean) {
         super(id, name, email, isActive);
      }

 public borrowBook(book: Book<T>,name:string) {
       if(!book.getIsAvaiable)
{
    throw new Error(`Sorry, the book ${book.getTitle()} is currently not available.`);
}
 book.borrowBook(name)
 this.BorrowedBooks.push(book);



 }

  public ShowTheBorrowedBooks(): string[] {

     return this.BorrowedBooks.map((book)=>book.getTitle());

  }




}

 class Librabry<T>{

   private books:Book<T>[]=[];

    public addBook(book:Book<T>){
          this.books.push(book)
    }
     public listofBooks(){
        return this.books.map((book)=>book.getInfo());
     }
 


 }



const  main=() =>{
  const book1 = new Book('The Great Gatsby', 'F. Scott Fitzgerald', 1925, true);
   const book2 = new Book('To Kill a Mockingbird', 'Harper Lee', 1960, true);

    book1.borrowBook('Alice');
    book1.borrowBook('Bob');
    const stident1 = new Students(1, 'John Doe',"e,a m",true);
    const stident1Name = stident1.getName();
    stident1.borrowBook(book1,stident1Name);

}
main()