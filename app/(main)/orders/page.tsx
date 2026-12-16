import connectDB from "@/lib/db"
import { getCurrentUser } from "@/lib/server-auth"
import Order from "@/models/Order"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { Suspense } from "react"
import { FaRegCheckCircle } from "react-icons/fa"

async function OrderList() {

  await connection()
  await connectDB()

  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }
  if (user.role !== 'buyer') {
    redirect('/products')
  }

  try {

    const orders = await Order.find({ userId: user.userId }).populate("items.productId")

    return (
      <div className='max-w-full m-5 sm:m-15 mt-10'>
        {orders.length > 0 ? (
          <>
            <h1 className='font-bold my-2'>Order history</h1>

            <div className="overflow-x-auto max-w-fit bg-white rounded-xl px-3 py-2 shadow-xl mt-2">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Product</th>
                    <th>Total Amt.</th>
                    <th>Payment Status</th>
                    <th>Order Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (

                    <tr key={order._id}>

                      <th className='text-gray-500'>
                        {index + 1}
                      </th>
                      <td className="min-w-50">
                        {order?.items.map((item: any) => (
                          <div key={item.productId} className="flex flex-wrap gap-2">
                            <div className="product-image">
                              <img src={item?.productId?.image || "/placeholder-image.jpg"} alt={item.name} className="h-7 w-7 object-cover rounded mb-2" />
                            </div>
                            <p>{item?.name} x {item.quantity}</p>
                          </div>
                        ))}
                      </td>
                      <td>{order?.totalAmount}</td>
                      <td>
                        <span className={`p-1 px-2 rounded-lg border-2 ${order.paymentStatus === 'paid' ? 'border-green-300 flex items-center gap-2 max-w-fit' : 'border-yellow-300'}`}>
                          {order.paymentStatus === 'paid' && (
                            <FaRegCheckCircle />
                          )}
                          {order.paymentStatus.toUpperCase()}
                        </span>
                      </td>

                      <td>
                        <span className={`p-1 px-2 rounded-lg ${order.orderStatus === 'shipped' ? 'bg-blue-200' : order.orderStatus === 'delivered' ? 'bg-green-300 flex items-center gap-2 max-w-fit' : 'bg-yellow-200'}`}>
                          {order.orderStatus === 'delivered' && (
                            <FaRegCheckCircle />
                          )}
                          {order.orderStatus.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}

                </tbody>
              </table>


            </div>
          </>
        ) : (
          <p className='w-full text-center mt-10'>Data not available</p>
        )}
      </div>
    )
  } catch (error) {
    console.error("Fetch orders error:", error);
  }
}

export default async function OrderPage() {
  return (
    <Suspense fallback={<p  className="p-10 text-center text-gray-500">Loading order history...</p>}>
      <OrderList />
    </Suspense>
  )
}