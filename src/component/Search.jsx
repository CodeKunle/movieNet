import React from 'react'

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className='search'>
        <div>
            <img src="searchIcon.svg" alt="search" />

            <input 
                type="text"
                placeholder='Enter your movie name'
                value={searchTerm}
                onChange={(e)=>setSearchTerm(e.target.value)}/>
        </div>    
    </div>
  )
}

export default Search
