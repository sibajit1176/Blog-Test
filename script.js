const API_URL = "https://crudcrud.com/api/4a760f5d312848dfabf085d47ecf2aea/blogs";

const image = document.getElementById("image");
const title = document.getElementById("title");
const desc = document.getElementById("desc");
const postBtn = document.getElementById("postBtn");
const blogContainer = document.getElementById("blogContainer");

let editId = null;


// Load Blogs
window.addEventListener("DOMContentLoaded", loadBlogs);

const totalBlog = document.getElementById("totalBlog");

async function loadBlogs() {
    const res = await fetch(API_URL);
    const data = await res.json();

    blogContainer.innerHTML = "";

    // Update Total Blog Count
    totalBlog.textContent = data.length;

    data.forEach(blog => showBlog(blog));
}


// POST / UPDATE
postBtn.addEventListener("click", async () => {

    const blogData = {
        image: image.value,
        title: title.value,
        desc: desc.value
    };

    if(editId){
        await fetch(`${API_URL}/${editId}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(blogData)
        });

        editId = null;
        postBtn.textContent = "POST BLOG";

    }else{

        await fetch(API_URL,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(blogData)
        });
    }

    clearInputs();
    loadBlogs();
});


// Show Blog
function showBlog(blog){

const div = document.createElement("div");

div.innerHTML = `

<h3>${blog.title}</h3>

<img src="${blog.image}" width="200"/>

<p>${blog.desc}</p>

<button onclick="editBlog('${blog._id}','${blog.image}','${blog.title}','${blog.desc}')">
Edit
</button>

<button onclick="deleteBlog('${blog._id}')">
Delete
</button>

<hr>

`;

blogContainer.appendChild(div);

}


// Delete
async function deleteBlog(id){

await fetch(`${API_URL}/${id}`,{
method:"DELETE"
});

loadBlogs();

}


// Edit
function editBlog(id,img,tit,des){

image.value = img;
title.value = tit;
desc.value = des;

editId = id;

postBtn.textContent = "EDIT BLOG";

}


// Clear Inputs
function clearInputs(){
image.value="";
title.value="";
desc.value="";
}