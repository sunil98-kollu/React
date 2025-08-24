import React from 'react'

export default function ViewUser({ clickedData }) {
  return (
    <div>
      {clickedData && (
            <div>
                <h2>Details of {clickedData.name}</h2>
                <p>Email: {clickedData.email}</p>
                <p>Phone: {clickedData.phone}</p>
                <p>Address: {clickedData.address.street}, {clickedData.address.city}, {clickedData.address.zipcode}</p>
            </div>
        )}
    </div>
  )
}
