import { useEffect, useRef, useState } from "react";
import { InputContainer, ResultDiv, StyledInput, H1, Item } from "./search-box.style";

const SearchComponent=()=>{
    const [searchResult, setSearchResult]=useState([]);
    const [searchString, setSearchSting]=useState("");
    const [cachedResult, setCachedResult]=useState({});
    const [activeItem, setActiveItem]=useState(-1);
    const [dropdownActive, setDropDownActive]=useState(false);
    const wrapperRef=useRef(null)
    const itemRef=useRef([]);
    useEffect(()=>{
        const search=async(query)=>{
            if(query===""){
                setSearchResult([]);
                return
            }
            if(cachedResult[query]){
                setSearchResult(cachedResult[query]);
                return
            }
            const response=await fetch(`https://dummyjson.com/products/search?q=${query}`);
            const data=await response.json();
            setCachedResult((prev)=>{
                return {...prev,[query]: data.products}
            })
            setSearchResult(data.products);
        }
        let intervalId=setTimeout(()=>search(searchString),300);
        //return clearInterval(intervalid); React expects a function that cleans up later,not the result of a cleanup right now.
        return ()=>clearInterval(intervalId)
    },[searchString, cachedResult])
    useEffect(()=>{
        const handleMouseDown=(e)=>{
            if(wrapperRef.current && !wrapperRef.current.contains(e.target)){
                setDropDownActive(false);
            }
        }
        document.addEventListener("mousedown",handleMouseDown);
        return (()=>document.removeEventListener("mousedown",handleMouseDown));
    },[])
    const handleKeyDown=(e)=>{
        if(e.key==="ArrowDown"){
            e.preventDefault();
            setActiveItem(prev=> prev<searchResult.length-1 ? prev+1 : prev)
        }
        if(e.key==="ArrowUp"){
            e.preventDefault();
            setActiveItem(prev=> prev>=0 ? prev-1 : prev)
        }
    }
    useEffect(()=>{
        if(activeItem !== -1 && itemRef.current[activeItem]){
            itemRef.current[activeItem].scrollIntoView({block: "nearest", behavior: "smooth"});
        }
    },[activeItem])
    return(
        <InputContainer ref={wrapperRef}>
            <H1>React Search Bar</H1>
            <StyledInput 
                placeholder="Search" 
                value={searchString} 
                onChange={(e)=>setSearchSting(e.target.value)} 
                onKeyDown={handleKeyDown}
                onFocus={()=>setDropDownActive(true)}
            />
            {dropdownActive && <ResultDiv>
                {searchResult.map((result, index)=><Item $active={index===activeItem} onMouseEnter={() => setActiveItem(index)} onMouseLeave={() => setActiveItem(-1)} ref={(e)=>itemRef.current[index]=e} key={result.id}>{result.title}</Item>)}
            </ResultDiv>}
        </InputContainer>
    )
}

export default SearchComponent;