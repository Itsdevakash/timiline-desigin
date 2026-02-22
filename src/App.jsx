import { Card, Timeline } from 'antd'
import { icons, ShoppingBag, Smile, ThumbsUp, User, Van } from 'lucide-react'
import React from 'react'

function App() {

  const basicItems = [
    { content: "Order placed" },
    { content: "Order picked by seller" },
    { content: "Order Dispatched" },
    { content: "Order reached delhi" },
    { content: "Order Received" },
  ]

    const basicItems2 = [
    { content: "Order placed" },
    { content: "Order picked by seller" },
    { content: "Order Dispatched" },
    { content: "Order reached delhi" },
    { content: "waiting", loading:true },
  ]

  const basicItems3 = [
    { title:"10 jan 2026", content: "Order placed" },
    { title:"11 jan 2026", content: "Order picked by seller" },
    { title:"13 jan 2026", content: "Order Dispatched" },
    { title:"15 jan 2026", content: "Order reached delhi" },
    { title:"20 jan 2026", content: "Order Received" },
  ]

  const basicItems4 = [
     { content: "Order placed" , icon: <ShoppingBag/>},
    { content: "Order picked by seller", icon : <User />},
    { content: "Order Dispatched" , icon : <Van />},
    { content: "Order reached delhi", icon : <Smile/>},
    { content: "Order Received", icon : <ThumbsUp /> },
  ]

   const basicItems5 = [
     { content: "Order placed" , icon: <ShoppingBag/>, color : "red"},
    { content: "Order picked by seller", icon : <User />, color : "yellow"},
    { content: "Order Dispatched" , icon : <Van />, color : "green"},
    { content: "Order reached delhi", icon : <Smile/>, color : "blue"},
    { content: "Order Received", icon : <ThumbsUp />, color : "skyblue" },
  ]

  return (
    <div className='bg-gray-200 min-h-screen'>
      <div className='grid grid-cols-2 gap-8 bg-white mx-auto w-9/12 rounded-xl p-8'>
      <Card title="Basic Example" hoverable>
        <Timeline items={basicItems}/>
      </Card>

       <Card title="Horizontal Example" hoverable>
        <Timeline items={basicItems} orientation='horizontal'/>
      </Card>
      </div>

       <div className='grid grid-cols-2 gap-8 bg-white mx-auto w-9/12 rounded-xl p-8'>
      <Card title="loading Example" hoverable>
        <Timeline items={basicItems2}/>
      </Card>

       <Card title="Date wise Example" hoverable>
        <Timeline items={basicItems3}/>
      </Card>

      <Card title="Icon Example" hoverable>
        <Timeline items={basicItems4}/>
      </Card>

       <Card title="Color Example" hoverable>
        <Timeline items={basicItems5}/>
      </Card>
      </div>
    </div>
  )
}

export default App
