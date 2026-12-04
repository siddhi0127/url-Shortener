import * as React from 'react';
import axios from 'axios';
import { serverUrl } from '../../helpers/Constants';

interface IFormContainerProps {
  onRefresh?: () => void; // Added prop type definition
}

const FormContainer: React.FunctionComponent<IFormContainerProps> = (props) => {
  const { onRefresh } = props; // Destructure the prop
  const [fullUrl, setFullUrl] = React.useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Submitting URL:", fullUrl);
    
    try {
      await axios.post(`${serverUrl}/shortUrl`, {
        fullUrl: fullUrl
      });
      setFullUrl("");
      
      // Trigger table refresh after creating a new short link
      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mx-auto ">
      <div className="bg-banner my-8 rounded-xl bg-cover bg-center">
        <div className="w-full h-full rounded-xl p-6 md:p-20 backdrop-brightness-50">
          <h2 className="text-white text-4xl text-center pb-4 font-bold">Url Shortner</h2>
          <p className="text-white text-center pb-2 text-xl font-extralight">Paste your untidy link to shorten it</p>
          <p className="text-white text-center pb-6 text-sm font-thin max-w-2xl mx-auto">
            A free tool to shorten a URL or reduce Link. Use our URL shortener to create a shortened & neat link, making it easy to use.
          </p>

          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center">
              <div className="relative flex w-full items-center rounded-lg bg-white p-2">
                
                <span className="text-gray-500 pl-3 pr-2 text-sm md:text-base font-medium select-none whitespace-nowrap">
                  urlshortner.link /
                </span>
                
                <input 
                  type="text" 
                  placeholder="add your link" 
                  required 
                  className="w-full bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none p-2 text-sm md:text-base" 
                  value={fullUrl}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFullUrl(e.target.value)}
                />

                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md px-5 py-2.5 text-sm md:text-base transition-all cursor-pointer whitespace-nowrap"
                >
                  Shorten Link
                </button>

              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormContainer;
