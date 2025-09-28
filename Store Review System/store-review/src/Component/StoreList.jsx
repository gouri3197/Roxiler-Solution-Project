import React, { useEffect, useState } from 'react';
import { getAllStoresForUser } from '../Services/storeService'; 
import { toast } from 'react-toastify';
import StoreCard from './StoreCard'; // New component for each store

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch stores on mount
  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await getAllStoresForUser();  
        if (response.status === 200) {
          setStores(response.data);  
        } else {
          toast.error('Failed to fetch stores.');
        }
      } catch (error) {
        console.error('Error fetching stores:', error);
        toast.error('An error occurred while fetching stores.');
      } finally {
        setLoading(false);  
      }
    };

    fetchStores();
  }, []);

  if (loading) {
    return <div>Loading stores...</div>;
  }

  if (!Array.isArray(stores)) {
    return <div>Error: Store data is not in the correct format.</div>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">All Stores</h2>
      {stores.length === 0 ? (
        <div>No stores found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      )}
    </div>
  );
};

export default StoreList;
