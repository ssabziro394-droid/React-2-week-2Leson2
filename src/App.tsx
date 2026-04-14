import { useEffect, useState } from 'react'
import { DeletData, GetData } from './redus/redux'
import { useDispatch, useSelector } from 'react-redux'

function App() {
  const dispatch = useDispatch()
  const data = useSelector((state: any) => state.counter.data)
  const isReject = useSelector((state: any) => state.counter.isReject)
  const isloading = useSelector((state: any) => state.counter.isloading)

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")

  useEffect(() => {
    dispatch(GetData() as any)
  }, [dispatch])

  if (isloading) return <h1 className="text-center text-xl mt-10">⏳ Loading...</h1>
  if (isReject) return <h1 className="text-center text-xl mt-10 text-red-500">❌ Error...</h1>
  
   



  return (
    <>

      <form action="">
        <input type="text" value={name} onChange={(el) => setName(el.target.value)} />
        <input type="text" value={description} onChange={(el) => setDescription(el.target.value)} />
        <button type='submit'>Add</button>
      </form>

      <div className="p-8 font-sans bg-gray-100 min-h-screen">


        <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">
          <table className="w-full text-center">

            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-3">Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data?.data?.map((item: any) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">

                  <td className="p-3">{item.name}</td>
                  <td>{item.description}</td>

                  <td className="space-x-2">
                    <button
                      onClick={() => dispatch(DeletData(item.id) as any)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                    >
                      🗑️
                    </button>

                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition"
                    >
                      ✏️
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </>
  )
}

export default App