
"use client"

import {useState} from "react"
import UploadImages from "@/components/UploadImages"
import Diagnosis from "@/components/Diagnosis"
import ComparisonTable from "@/components/ComparisonTable"

export default function Home(){

 const [imageUrl,setImageUrl]=useState(null)

 return(
  <div style={{padding:40}}>

   <h1>DigitalParker AI Analyzer</h1>

   <UploadImages onUpload={setImageUrl}/>

   {imageUrl && <Diagnosis imageUrl={imageUrl}/>}

   <ComparisonTable/>

   <p>Contacto: +56945076214</p>

  </div>
 )

}
