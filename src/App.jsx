import React, { useEffect, useState } from 'react'
import Hero from './components/Hero'
import KPIs from './components/KPIs'
import Why from './components/Why'
import PledgeForm from './components/PledgeForm'
import PledgeWall from './components/PledgeWall'
import CertificateCanvas from './components/CertificateCanvas'

export default function App(){
  const [pledges, setPledges] = useState([])
  const [showCert, setShowCert] = useState(null)
  const[ids,setid]=useState(4);
  useEffect(()=> {
    // load static pledges from public folder
    fetch('/pledges.json').then(r=>r.json()).then(data=>{
      const local = JSON.parse(localStorage.getItem('newPledges')||'[]')
      setPledges([...data, ...local])
    }).catch(err=>{
      const local = JSON.parse(localStorage.getItem('newPledges')||'[]')
      setPledges(local)
    })
  },[])

  const addPledge = (entry) => {
    // append locally (simulate backend)
    const newEntry = {...entry, date: new Date().toISOString().slice(0,10),id:ids}
    const updated = [newEntry, ...pledges]
    setid(ids+1)
    setPledges(updated)
    // save only new ones locally
    const existingNew = JSON.parse(localStorage.getItem('newPledges')||'[]')
    localStorage.setItem('newPledges', JSON.stringify([newEntry, ...existingNew]))
    // show certificate
    setShowCert(newEntry)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
     
      <div className='container mx-auto p-4'>
         <Hero />
        <KPIs pledges={pledges} />
        <Why />
        <PledgeForm onSubmit={addPledge} />
        <PledgeWall pledges={pledges} />
</div>
      {showCert && <CertificateCanvas entry={showCert} onClose={()=>setShowCert(null)} />}
    </div>
  )
}
