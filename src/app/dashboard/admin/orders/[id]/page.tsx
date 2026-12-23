import OrderDetailPage from '@/app/dashboard/user/orders/[id]/page'
import React from 'react'

function page() {
  return (
    <div>
      <OrderDetailPage backLink={"/dashboard/admin/orders"}/>
    </div>
  )
}

export default page