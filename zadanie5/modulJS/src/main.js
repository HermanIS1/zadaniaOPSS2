import { get, post } from "./httpClient.js";
import "../src/style.css";

const API_BASE = "https://jsonplaceholder.typicode.com";

async function testApi() {
  const getResult = await get(API_BASE, "posts", {
    userId: 1,
    _limit: 2,
  });
  console.log("GET Result:", getResult);

  const postResult = await post(API_BASE, "posts", {
    title: "Mój nowy post",
    body: "Treść posta",
    userId: 1,
  });
  console.log("POST Result:", postResult);

  document.getElementById("app").innerHTML = `
    <div id="center">
      <h1>Test modułu HTTP</h1>
      
      <h2>Wynik zapytania GET:</h2>
      <code><pre style="text-align: left; margin: 0;">${JSON.stringify(getResult, null, 2)}</pre></code>
      
      <br />
      
      <h2>Wynik zapytania POST:</h2>
      <code><pre style="text-align: left; margin: 0;">${JSON.stringify(postResult, null, 2)}</pre></code>
    </div>
  `;
}

testApi();
