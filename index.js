import express from "express";
import bodyParser from "body-parser";
import mysql from "mysql2/promise";
import session from 'express-session';
import { BlogPage, LandingPage, LoginPage, SignupPage, EditPage } from "./pages.js";
import React from "react"
import ReactDOMServer from "react-dom/server";


const pool = mysql.createPool({
  host:"localhost",
  user:"cs312-server",
  password:'!@#$%^&*()poiuytrewq',
  database:"blog",
  waitForConnections:true,
  connectionLimit:10,
  queueLimit:0,
  port:8808 // MIGHT NEED TO CHANGE PORT
})

const posts_query = "SELECT * FROM Post;"
const doctype = "<!DOCTYPE html>"
const [rows] = await pool.query('SELECT * FROM Poster');
console.log(rows);

const app = express();
const port = 3000;

//set up express
//public folder holds public information (styling)
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: 'some-secret-key' // keep this secret
}));
app.get("/", (req,res)=>{
  const html = LandingPage({error:"no error"});
  res.send(doctype + html);
})

//base url in order to get the user easily
app.get("/login", (req, res) => {
  res.send(doctype + LoginPage());
});

app.get("/signup", (req,res)=>{
  res.send(doctype+SignupPage({error:"no error"}));
});

app.post("/signup", async (req,res)=>{
  var {user_name, password} = req.body
  console.log(user_name);
  try {
    await pool.query(`INSERT INTO poster(poster_name, poster_password) VALUES ("${user_name}", "${password}")`)
    posts = await pool.query(posts_query)
    res.send(doctype+BlogPage({
      user:{poster_name:user_name, password:password},
      posts: posts
    }))

  } catch(err) {
    console.log(err)
    const error = "Name taken, please choose another name."
    res.send(doctype+SignupPage({error:error}))
  }
})

app.post("/register", async (req, res) => {
  var user = req.body;
  
  try {
    pool.query(`INSERT INTO Poster(poster_name, password) VALUES(${user.name}, ${user.password})`)
    res.send(doctype+LoginPage());
  } catch(err){
    console.log(err)
  }
});

app.post("/login", async (req, res) => {
  var user = req.body;
  console.log(user);
  var exists = await pool.query(`SELECT * FROM Poster WHERE poster_name="${user.user_name}" AND poster_password="${user.password}";`)
  //checking here shows if the entry exists or not, remember name is UNIQUE so multiple users cannot have the same name
  if (exists[0][0])
  {
    var poster = exists[0][0]
    console.log(poster)
    req.session.user = poster;
    res.redirect("/posts");

  } else {
    res.send(doctype + LoginPage());
  }
  

});

app.get("/posts", async (req, res) => {
  var user = req.session.user;
  console.log(user);
  console.log("get /posts")
  var query_out = await pool.query(posts_query);
  const posts = query_out[0];
  
  console.log(posts)

  res.send(doctype+BlogPage({posts:posts, user:user}));
});

//make express listen
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

app.post("/posts", (req,res) => {
  const user = req.session.user
  console.log(user);
  var newPost = req.body;
  var poster_id = parseInt(newPost.poster_id)

  var date = new Date();

  console.log(newPost)

  pool.query(`INSERT INTO Post (body, header, poster_id, post_date, poster_name) VALUES("${newPost.postBody}", "${newPost.header}", "${poster_id}", "${date}", "${newPost.poster_name}");`)

  res.redirect("/posts");
})

//how to edit post is to use a get request (using html)
app.get("/edit", async (req,res) => {
  //const id = parseInt(req.query["id"]);
  var id = req.query["id"]
  var poster_id = req.session.user.poster_id;
  console.log(poster_id);
  
  var result = await pool.query(`SELECT * FROM post WHERE post_id = ${id} AND poster_id = ${poster_id}`);
  if (!result[0][0]) {
    const error = "You can only edit your own posts!";
    var posts = (await pool.query(posts_query))[0];
    const user = req.session.user;
    res.render(BlogPage({posts:posts, user:user, err: error }));
    return;
  }

  const post = result[0][0];
    
  res.send(doctype+EditPage({post:post, id:id}))
})

app.post("/edit", async (req,res) => {
  var updatePost = req.body;
  console.log(updatePost);

  const date = new Date();
  
  //TODO things for editing posts using post id
  pool.query(`UPDATE Post SET header = "${updatePost.header}", body = "${updatePost.body}", post_date = "${date}" WHERE post_id = ${updatePost.post_id}`)

  res.redirect("/posts");
})


app.post("/delete", async (req,res) => {
  //only delete your own posts
  const id = parseInt(req.body["id"]);
  if (req.session.user.poster_id != req.body['poster_id']) {
    console.log(req.body['poster_id'] +' = '+ req.session.user.poster_id)
    console.log("Unauthorized delete");
    const error = "You can only delete your own posts!";
    var posts = (await pool.query(posts_query))[0];
    const user = req.session.user;
    res.send(doctype+BlogPage({posts:posts, user:user, err: error }));
    return;
  }

  await pool.query(`DELETE FROM Post WHERE post_id = ${id};`)

  res.redirect("/posts");
})
