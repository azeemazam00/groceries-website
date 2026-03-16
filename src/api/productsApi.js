const fetchProducts = async () => {
    const response = await fetch('YOUR_RAPIDAPI_ENDPOINT', {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': 'YOUR_RAPIDAPI_KEY',
      },
    });
    const data = await response.json();
    return data;
  };
  
  export default fetchProducts;
  