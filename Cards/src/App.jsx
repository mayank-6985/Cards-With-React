import Cards from './components/Cards.jsx'
import jobCardsData from './components/user.jsx'

function App() {
  return (
   <div className='parent'>
     {jobCardsData.map(function(elem){
      return <Cards company={elem.companyName}
       logo={elem.companyLogo}
        worktyp={elem.workType} 
        pay={elem.payPerHour} 
        post={elem.position}
         emptype={elem.employmentType}
          location={elem.location}
           posted={elem.datePosted}/>
    })}
   </div>
  )
}

export default App
