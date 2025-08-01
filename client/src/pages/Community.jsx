import { useAuth, useUser } from '@clerk/clerk-react'
import React, { useEffect, useState } from 'react'
import { dummyPublishedCreationData } from '../assets/assets'
import { Heart } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const [creations, setCreations] = useState([])
  const { user } = useUser()
  const [loading, setLoading] = useState(true)
  const { getToken } = useAuth()

  const fetchCreations = async () => {
     try{
    
      const { data } = await axios.get('/api/user/grt-published-creations', {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })

      if (data.success) {
        setCreations(data.creations)
      } else {
        toast.error(data.message)
      }
     }
     catch (error) {
      toast.error(error.message || 'Something went wrong')
  }
  setLoading(false)
}

const imageLikeToggle = async(id)=>{
  try{
   const { data } = await axios.post('/api/user/grt-published-creations',{id}, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })

      if(data.success){
        toast.success(data.message)
        await fetchCreations()
      }else{
        toast.error(data.message)
      }

  }catch(error){
     toast.error(data.message)

  }

}

  useEffect(() => {
    if (user) {
      fetchCreations()
    }
  }, [user])

  return !loading ? (
    <div className="flex-1 h-full flex flex-col gap-4 p-6">
      <h2 className="text-xl font-semibold">Creations</h2>

      <div className="flex flex-wrap">
        {creations.map((creation, index) => (
          <div
            key={index}
            className="p-3 w-full sm:w-1/2 lg:w-1/3"
          >
            <div className="relative group">
              {/* Image */}
              <img
                src={creation.content}
                alt="generated"
                className="w-full h-64 object-cover rounded-lg"
              />

              {/* Text + Like: Hidden by default, shown on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-between items-end">
                <p className="text-sm line-clamp-2">{creation.prompt}</p>
                <div className="flex items-center gap-1">
                  <p className="text-sm">{creation.likes.length}</p>
                  <Heart onClick={()=>imageLikeToggle(creation.id)}
                    className={`w-5 h-5 hover:scale-110 cursor-pointer ${
                      creation.likes.includes(user?.id)
                        ? 'fill-red-500 text-red-600'
                        : 'text-white'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  ):(
    <div className='flex justify-center items-center h-full'>
    <span className='w-10 h-10 my-1 runded-full border-3 border-primary border-t-transparent animate-spin'></span>
    </div>
  )
  
}

export default Community
