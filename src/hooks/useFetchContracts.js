import { useState, useEffect } from "react";
import axios from "axios";

export default function useFetchContracts(){
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    let mounted = true;
    setLoading(true);
    axios.get("/contracts.json")
      .then(res => {
        if(!mounted) return;
        setData(res.data || []);
        setLoading(false);
      })
      .catch(err => {
        if(!mounted) return;
        setError(err.message || "Failed to load");
        setLoading(false);
      });
    return ()=> mounted=false;
  }, []);

  return { data, loading, error };
}
