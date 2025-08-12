export async function fetchData() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  return response.json();
}
