// Async JavaScript, Fetch, Promises Training
const USD_ETB_URL =
  "https://api.frankfurter.dev/v2/rate/USD/ETB?providers=NBE";

const POSTS_URL =
  "https://api.jsonplaceholder.dev/posts";


   // Fetch USD → ETB rate

async function getUsdToEtbRate() {
  const res = await fetch(USD_ETB_URL);

  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`);
  }

  const data = await res.json();

  return data.rate;
}
  //Rewrite fetch → json → render using async/await
async function fetchAndRenderPosts() {
  const output = document.querySelector("#output");

  try {
    const res = await fetch(POSTS_URL);

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    const posts = await res.json();

    // Render the first five posts
    output.innerHTML = "";

    posts.slice(0, 5).forEach((post) => {
      const article = document.createElement("article");

      const title = document.createElement("h3");
      title.textContent = post.title;

      const body = document.createElement("p");
      body.textContent = post.body;

      article.append(title, body);
      output.append(article);
    });
  } catch (error) {
    output.textContent = `Error: ${error.message}`;
  }
}
   // Network error vs HTTP 404
   async function testErrors() {

  // A deliberately wrong URL/domain.
  // fetch() rejects, so catch() runs.
  try {
    await fetch("https://this-url-does-not-exist.example/not-real");

    console.log("This line should not normally run.");
  } catch (error) {
    console.log("Network error caught:", error.message);
  }


  // A real URL that returns HTTP 404.
  // fetch() itself resolves, so we MUST check res.ok.
  try {
    const res = await fetch(
      "https://api.jsonplaceholder.dev/posts/999999"
    );

    console.log("404 response received.");
    console.log("res.ok:", res.ok);
    console.log("status:", res.status);

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }
  } catch (error) {
    console.log("HTTP error caught:", error.message);
  }
}


// Promise.all — fetch details in parallel

async function fetchFirstTwoPostDetails() {
  try {
    // First fetch the list
    const res = await fetch(POSTS_URL);

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    const posts = await res.json();

    // Get IDs of the first two items
    const firstTwoIds = posts.slice(0, 2).map((post) => post.id);

    // Both requests start together.
    const details = await Promise.all(
      firstTwoIds.map(async (id) => {
        const response = await fetch(`${POSTS_URL}/${id}`);

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        return response.json();
      })
    );

    console.log("First two post details:", details);

    return details;
  } catch (error) {
    console.error("Promise.all error:", error.message);
  }
}


// Run exercises 1, 3 and 4 from the console

async function Day10Test() {
  try {
    const rate = await getUsdToEtbRate();
    console.log(`1. USD → ETB: 1 USD = ${rate} ETB`);
  } catch (error) {
    console.error("1. Rate error:", error.message);
  }

  console.log("3. Error handling:");
  await testErrors();

  console.log("4. Promise.all:");
  await fetchFirstTwoPostDetails();
}

Day10Test();