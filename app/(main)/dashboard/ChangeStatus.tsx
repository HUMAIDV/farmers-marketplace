"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaEdit } from "react-icons/fa";

interface ChangeStatusProps {
  orderId: string,
  currentStatus: string
}

export default function ChangeStatus({ orderId, currentStatus }: ChangeStatusProps) {

  const [showChange, setShowChange] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [newStatus, setNewStatus] = useState(currentStatus === "shipped" ? "delivered" : "shipped")

  const router = useRouter()

  const handleSubmit = async () => {
    try {
      setLoading(true)
      setMessage('')

      if (!newStatus || newStatus === currentStatus) return;

      const response = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        body: JSON.stringify({ orderStatus: newStatus }),

      })
      const data = await response.json()
      if (!response.ok) {
        setMessage(data.message || 'Error updating order status')
        return;
      }

      setShowChange(false)
      router.refresh()

    } catch (error) {
      setMessage('Internal server error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button type="submit" onClick={() => { setShowChange(true) }} className="btn"><FaEdit /></button>

      {showChange && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowChange(false)}
          />

          <div className="relative z-10 w-full max-w-md scale-100 rounded-xl bg-white p-6 shadow-xl transition-all dark:bg-neutral-800">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Update order status
            </h3>


            <select name="" id="" className="my-10 w-full p-2 rounded border-1" value={newStatus} onChange={(e) => { setNewStatus(e.target.value) }}>
              {currentStatus === "shipped" ? (
                <option value="delivered">Delivered</option>
              ) : (
                <option value="shipped">Shipped</option>
              )}
            </select>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                className="rounded-lg bg-[#f5f8ef] px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-neutral-700 dark:text-gray-200 dark:hover:bg-neutral-600"
                onClick={() => setShowChange(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 active:bg-red-800"
                onClick={handleSubmit}
              >
                {loading ? 'Updating...' : 'Update'}
              </button>
            </div>
            {message}
          </div>
        </div>
      )}
    </div>
  )
}