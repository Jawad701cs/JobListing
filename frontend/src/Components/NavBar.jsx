 
import '../Styles/NavBar.css'
import { Link } from 'react-router-dom'

function NavBar({setSort,setfilter}) {
   
   const handleSort =(e) => {
       setSort(e.target.value);
   }

   const handlefilter =(e) => {
    setfilter(e.target.value)
   }
  return (
    <div className='nav'>
        <div>
            <h1>Job Listing</h1>
        </div>
        <div className='nav1'>
            <div className='link1'>
               <Link to="/" className='link'>Home</Link>
            </div>
             <div className='link1'>
                <Link to="/addmember" className='link'>Add Job</Link>
            </div>
            <div className=''>
                 <input type="text"  onChange={handlefilter} name="" id="" placeholder='Filter Jobs ' style={{height:"25px", borderRadius:"5px"}}/>
            </div>
            <div className=''>
                <select name="" id=""  onChange={handleSort}>
                    <option value="" >Sort By</option>
                    <option value="title">Title</option>
                    <option value="company">Name</option>
                    <option value="date">Date</option>
                </select>
            </div>
           
        </div>
    </div>
  )
}

export default NavBar
