import { useState, useEffect } from 'react'


function App() {
  const [data, setData] = useState({});
  const [error, setError] = useState('');
  const [isLoading, setIsloading] = useState(false)
  const url = 'https://api.freeapi.app/api/v1/public/randomjokes';
  const options = { method: 'GET', headers: { accept: 'application/json' ,'Access-Control-Allow-Origin': '*'} };
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsloading(true);
        const res = await fetch(url,options);
        const data = await res.json();
        console.log("API DATA:", data);
        setData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsloading(false);
      }
    };

    fetchData();
  }, []);
  if(isLoading){
    return(
      <div className='flex justify-center items-center text-4xl text-white'>
          <p>Loading...</p>
      </div>
    )
  }
  if(error){
    return(
      <div className='flex justify-center items-center text-4xl text-red'>
          <p>{error.message}</p>
      </div>
    )

  }
 const jokes=data?.data?.data||[];

  return (
  <div className="min-h-screen bg-gradient-to-br from-orange-200 to-yellow-100 p-6 flex flex-col items-center">
    
    <h1 className="text-3xl font-bold text-orange-600 mb-6">
      😂 Random Jokes
    </h1>

    <div className="flex flex-col gap-4 w-full max-w-2xl">
      {jokes.map((joke) => (
        <div
          key={joke.id}
          className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition duration-300"
        >
          <p className="text-sm text-orange-500 font-semibold mb-2">
            {joke.categories?.[0] || "General"}
          </p>

          <p className="text-gray-700 text-base leading-relaxed">
            {joke.content}
          </p>
        </div>
      ))}
    </div>
  </div>
);
}

export default App
