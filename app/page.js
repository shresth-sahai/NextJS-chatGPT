'use client'
import { useState } from "react";
import { FaCopy,FaSpinner } from "react-icons/fa";

export default function Home() {

  const[prompt,setPrompt] =useState('');
  const [result,setResult]=useState('');
  const  [isLoading,setIsLoading]=useState(false);
  const[error,setError]=useState('');

  const handleSubmit=async(e)=>{
    e.preventDefault();
    if(!prompt.trim()) return;
    setIsLoading(true);
    setError('');
    setResult('');

    try{
      const response=await fetch('/api/generate',{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
        },
        body:JSON.stringify({prompt})
      });
      const data=await response.json();

      if(!response.ok){
        throw new Error(data.error || 'Failed to generate Text ');
      }
      setResult(data.result);
    }catch(err){
      setError(err.message);
    }
  finally{
    setIsLoading(false);
  };
}
  const copyToClipBoard=()=>{
    if(!result){
      navigator.clipboard.writeText(result);
      alert('Copied to clipboard');
    }
  }

  return (
  

      <div className="min-h-screen bg-gray-50-p-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
              AI Writing assistent 
            </h1>

              <form onSubmit={handleSubmit} className="mb-8">
                <textarea
                value={prompt}
                onChange={(e)=> setPrompt(e.target.value)}
                placeholder="Enter your writing prompt or text to validate/improve"
                className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <button 
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
                >
                  {isLoading ? (
                    <span className="flext items-center">
                      <FaSpinner className="animate-spin mr-2"/> Generating ...
                    </span>
                  ): (
                    'Generate'
                  )}

                </button>
              </form>

              {error && (
                <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
                  {error}
                  </div>
              ) }

              {result && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold"> Generated Text  </h2>
                    <button
                    onClick={copyToClipBoard}
                    className="flex items-center text-bluw-600 hover:text-blue-800"
                    >

                      <FaCopy className="mr-1"/> Copy
                    </button>
                    </div>
                    <div className="prose max-w-none whitespace-pre-wrap">
                      {result}
                      </div>
                  </div>
              )}



            </div>
      </div>

  );

}