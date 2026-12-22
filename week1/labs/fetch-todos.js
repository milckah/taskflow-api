const URL_TODOS = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

try {
  const response = await fetch(URL_TODOS);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  const todos = await response.json();
  console.log(todos);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}