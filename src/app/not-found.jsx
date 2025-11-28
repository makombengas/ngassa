"use client"


import Error from 'next/error'

import React from 'react'


const NotFound = () => {
 
  return (
    
    <html lang="en">
    
    <body>
      
        <Error statusCode={404} title={"Page Not Found"}/>
       
      
    </body>
    </html>
  )
}

export default NotFound