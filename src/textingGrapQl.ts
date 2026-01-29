// this ia made so you can test the graph Ql project (http://localhost:3000/graphql) uncomment each part run comment out again use the other one 
// You can change the inputs and outPuts according to you 

//                THANKYOU 



// # =========================
// # 1️⃣ GET ALL BOOKS
// # =========================
// # query {
// #   getAllBooks {
// #     id
// #     title
// #     author
// #     createdAt
// #   }
// # }

// # =========================
// # 2️⃣ GET BOOK BY ID
// # =========================
// # query {
// #   getBook(id: "697b46d2600af40dbdeb0a21") {
// #     id
// #     title
// #     author
// #     createdAt
// #   }
// # }

// # =========================
// # 3️⃣ CREATE BOOK
// # =========================
// # mutation {
// #   createBook(
// #     input: {
// #       title: "The Pragmatic Prograngmmer"
// #       author: "Andy Hunt"
// #     }
// #   ) {
// #     id
// #     title
// #     author
// #     createdAt
// #   }
// # }

// # =========================
// # 4️⃣ UPDATE BOOK
// # =========================
// # mutation {
// #   updateBook(
// #     input: {
// #       id: "697b46d2600af40dbdeb0a21"
// #       title: "The Pragmatic Programmer (Updated)"
// #       author: "Andy Hunt & Dave Thomas"
// #     }
// #   ) {
// #     id
// #     title
// #     author
// #     createdAt
// #   }
// # }

// # =========================
// # 5️⃣ DELETE BOOK
// # =========================
// # mutation {
// #   deleteBook(id: "697b46d2600af40dbdeb0a21") {
// #     id
// #     title
// #   }
// # }
