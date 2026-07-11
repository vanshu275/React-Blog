const App = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
 return (
    <div>
      <p>The API endpoint is: {apiUrl}</p>
    </div>
  );
}

export default App
