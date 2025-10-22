//MY QUERIES
//question 1 finding all books by a specific genre
db.books.find({genre: "Fiction"})
//the above query finds all the books with the genre fiction


//question 2finding books published after a certain year
db.books.find({published_year: {$gt: 1951}})
//the above command derives all books published after 1951


//question 3 Find books by a specific author
db.books.find({author: "Paulo Coelho"})
//the above command finds book by the author


//question 4 Update the price of a specific book
db.books.updateOne({author: "Paulo Coelho"}, {$set: {price: 15.00} })
//the above query changes the price of the book to 15.00$


//question 5 Delete a book by its title
db.books.deleteOne({title: "The Hobbit"})
//the above query deletes one book by its title


//ADVANCED QUERIES
//question 1 Write a query to find books that are both in stock and published after 2010
db.books.find({in_stock: true, published_year: {$gt: 2010}})
//the gt means greater than


//question 2
//Use projection to return only the title, author, and price fields in your queries
db.books.find({}, { title: 1, author: 1, price: 1, _id: 0 })
//the above query uses projection to return the title author and the price


//question 3
//Implement sorting to display books by price (both ascending and descending)
// Sort by price ascending (cheapest first)
db.books.find({}, { title: 1, author: 1, price: 1, _id: 0 }).sort({ price: 1 })
// Sort by price descending (most expensive first)
db.books.find({},{ title: 1, author: 1, price: 1, _id: 0 }).sort({ price: -1 })


//question 4
//Use the limit and skip methods to implement pagination (5 books per page)
//Formula for pagination
const pageSize = 5;
const pageNumber = 1; // Page you want to view (1, 2, 3, etc.)
db.books.find().limit(5)
db.books.find().skip(5).limit(5)
//the above formula displays 5 books per page


//AGGREGATION PIPELINE
//question 1
//Create an aggregation pipeline to calculate the average price of books by genre
db.books.aggregate([{$group: {_id: "$genre",averagePrice: { $avg: "$price" }}}])

//question 2
//Create an aggregation pipeline to find the author with the most books in the collection
db.books.aggregate([{$group: {_id: "$author",bookCount: { $sum: 1 }}},{$sort: { bookCount: -1 }},{$limit: 1}])


//question 3
//Implement a pipeline that groups books by publication decade and counts them
db.books.aggregate([{$group: {_id: {$subtract: ["$published_year",{ $mod: ["$published_year", 10] }]}
    ,bookCount: { $sum: 1 }}},
  {
    $sort: { _id: 1 }
  },
  {
    $project: {
      _id: 0,
      decade: "$_id",
      bookCount: 1
    }
  }
])



//INDEXING
//question 1
//Create an index on the title field for faster searches
db.books.createIndex({ title: 1 })
//the above formula creates and index for title
db.books.getIndexes()
//the above line of code shows or verifies the indexes within a collection(books)


//question 2
//Create a compound index on author and published_year
db.books.createIndex({ author: 1, published_year: -1 })
//sorts by author in ascending order and published year in decending order
