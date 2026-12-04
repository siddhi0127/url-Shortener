import * as React from 'react';
import FormContainer from '../FormContainer/FormContainer';
import type { urlData } from '../../interface/urlData';
import axios from 'axios';
import { serverUrl } from '../../helpers/Constants';
import DataTable from '../DataTable/DataTable';

interface IAppProps {}

const App: React.FunctionComponent<IAppProps> = () => {
  const [data, setData] = React.useState<urlData[]>([]);

  const fetchTableData = async () => {
    try {
      const response = await axios.get(`${serverUrl}/shortUrl`);
      console.log("The response from server is : ", response);
      setData(response.data);
    } catch (error) {
      console.error("Failed to fetch data:", error);
    }
  };

  React.useEffect(() => {
    fetchTableData();
  }, []);

  return (
    <>
      {/* Refreshes table immediately after a new link is successfully made */}
      <FormContainer onRefresh={fetchTableData} />
      
      {/* Refreshes table immediately after a link row is deleted */}
      <DataTable data={data} onRefresh={fetchTableData} />
    </>
  );
};

export default App;
