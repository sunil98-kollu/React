import React from 'react'
import styles from './AdminDashboard.module.css'
export default function AdminDashBoard() {
  
    const colorObj={color:'blue'}
    return (
    <div>
         {/*   */}
     <p style={{ color:'red',background:'yellow'}}> welcome admin dashbord</p>
     <p style={colorObj}> welcome admin </p> 
    
    <p className={styles.myModule}>module css</p>
    </div>
  )
}
