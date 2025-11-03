import react from "react";

// most of this comes straight from the ejs files.
// creating react components would work, but this was easier, probably obvious why. react.createElement() would take a lot more refactoring.
// besides this is more readable to me anyway.

/* I would like to elaborate why I am doing my code this way. Since most sites (geeks for geeks, scientyfic world, and others) use code like this:
 
(from https://scientyficworld.org/how-to-use-query-parameters-with-react-router/):
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/products" element={<ProductsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

  however I get compile errors with '<' symbols, so I turned the HTML into strings since that is one way react does this anyway. including react
  https://react.dev/learn
  while never specifying what theyre importing or doing to not get the compile error. I see babel being used a lot but that was not working and felt too odd of a workaround, even if this seems odd, babel was giving me some weird errors.
*/

export function Header() {
  return (
    `<head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="stylesheet" href="/styling.css" />
      <title>Blogposts</title>
    </head>`
  );
}

export function LandingPage({error=""}) {
  return (`${Header()}
    <p>${error}</p>
    <p>Login or Signup please <p>
    <form method="get" action="/signup">
    <button type="submit">Signup!</button></form>
    <form method="get" action="/login">
    <button type="submit">Login</button></form>`);
}

export function LoginPage() {
  return (`<html> ${Header()}
    <div><form method="Post">
    <input type="text" name="user_name"/>
    <input type="password" name="password"/>
    <button type="submit">Submit</button>
    </form></div></html>`);
}

export function SignupPage({error=""}) {
  return (`<html>
    ${Header()}
    <p>${error}</p>
    <form method="post" action="/signup">
      <label>Name:
      <input type="text" required="true" name="user_name"/></label>
      <label>Password:
      <input type="password" required="true" name="password"/></label>
      <button type="submit">Sign up!</button>
    </form>
  </html>`);
}

export function BlogPage({user, posts, error=""}) {
  if (user==null){
    return LandingPage("Error occured, please login or signup")
  }
  return (`<html>
    ${Header()}
    <div>
    <h1>Blogposts</h1>
    <div>
      <form method="post" action="/posts">
        <label>Name: ${user.poster_name}
          <input type="hidden" name="poster_name"  value=${user.poster_name} /> 
        </label>
        <label>Header:</label>
        <textarea required="true" name="header"></textarea>
        <label>Content:</label>
          What do you want to say? What must the world know?
        <textarea required="true" name="postBody"></textarea>
        <input type="hidden" name="poster_id" value=${user.poster_id} />
        <button type="submit">Post!</button>
      </form>
      </div>
    <p>${error}</p>
      ${BlogPosts({posts})}
    </div>
  </html>`);
}

function BlogPosts({posts}) {
  console.log(posts)
  var postsHTML = `<div id="posts">`
  var post
  for (var index in posts)
  {
    post = posts[index]
    console.log("\npost:")
    console.log(post);
    postsHTML += BlogPost({post});
  }
  postsHTML += `<div/>`
  return postsHTML
}

function BlogPost({post}) {
  return (`<div id="post">
          <div>Operator: ${post?.poster_name},<br/> Time: ${post?.post_date}</div>
          <h3>${post?.header}</h3>
          <div>
            ${post?.body}<br/>
        </div>
        <div>
          <form method="get" action="/edit">
            <input type="hidden" name="id" value=${post?.post_id} />
            <input type="hidden" name="poster_id" value=${post?.poster_id} />
            <button type="submit">edit</button>
          </form>
          <form method="post" action="/delete">
            <input type="hidden" name="id" value=${post?.post_id} />
            <input type="hidden" name="poster_id" value=${post?.poster_id} />
            <button type="submit">delete</button>
          </form>
        </div>
      </div>`)
}

export function EditPage({post, id}) {
  return (`<html> ${Header()}
  <body>
      <p>name: ${post.poster_name} </p>
      <p>date: ${post.post_date}</p>
    <form method="post" action="/edit?id="+${id}>
      <textarea required="true" name="header">${post.header}</textarea>
      <textarea required="true" name="body">${post.body}</textarea>
      <input type="hidden" name="poster_name" value=${post.poster_name}>
      <input type="hidden" name="post_id" value=${post.post_id}>
      <input type="hidden" name="poster_id" value=${post.poster_id}>
      <button type="submit">Save</button>
    </form>
  </body>
</html>`)
}