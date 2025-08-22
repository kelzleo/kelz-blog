import {  useState, useEffect } from "react";
import BlogList from "./BlogList";
const Home = () => {
    const [blogs, setBlogs] = useState(null);
    const [isPending, setIsPending] = useState(true)
   // const handleDelete = (id) => {
     //   const newBlogs = blogs.filter(blog => blog.id !== id);
       // setBlogs(newBlogs);

    //}
    
    const [name, setName] = useState('kelz')
    useEffect(() => {
        setTimeout(() => {
            fetch('http://localhost:8000/blogs')
        .then(res => {
            return res.json();
        })
        .then(((data) => {
            console.log(data)
            setBlogs(data)
            setIsPending(false)

        }))
        }, 1000)
    }, [name]);

    const handleClick = () => {
        setName('mario')
        
    }

    

    
    return (
        <div className="home">
            <p>{ name }</p>
            <button onClick={() => setName('luigi')}>click</button>
          { isPending && <div>Loading.....</div>}
           {blogs && <BlogList blogs={blogs} title="All Blogs"></BlogList>}
           {blogs && <BlogList blogs={blogs.filter((blog)=> blog.author ==='kelz' )} title="Kelz Blogs"></BlogList>}
        </div>
    );
}
 
export default Home;