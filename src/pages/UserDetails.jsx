
import React, { useState, useEffect } from "react";
import "../App";


function UserDetails() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [userData, setUserData] = useState([]);

  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    age: "",
  });
 const [fil,setFil] =useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [friend, setfriend] = useState(false);
  const [need,setNeed]=useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "", email: "", phone: "", company: "", age: "",
    gender: "male", address: "", latitude: "", longitude: "",
    favoriteFruit: "", profilePicture: "", tags: "", friends: ""
  });
  const [formErrors, setFormErrors] = useState({});

                                                          let [tab,setTab]=useState(true);



  const itemsPerPage = 6;

  useEffect(() => {
    let isMounted = true;

    const fetchUserData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("http://localhost:3001/user");

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (isMounted) {
          setUserData(data);
          setFil(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUserData();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const validate = () => {
    let errors = {};
    if (!newUser.name || newUser.name.length < 3) errors.name = "Name must be at least 3 characters.";
    if (!/\S+@\S+\.\S+/.test(newUser.email)) errors.email = "Invalid email format.";
    if (!/^\d{10,15}$/.test(newUser.phone.replace(/\D/g, ""))) errors.phone = "Invalid phone number.";
    if (Number(newUser.age) <= 18) errors.age = "Age must be greater than 18.";
    if (isNaN(newUser.latitude) || newUser.latitude === "") errors.latitude = "Invalid Latitude.";
    if (isNaN(newUser.longitude) || newUser.longitude === "") errors.longitude = "Invalid Longitude.";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };


  const handleAddUserChange = (e) => {
    const { name, value } = e.target;
    setNewUser(prev => ({ ...prev, [name]: value }));

    if (formErrors[name]) setFormErrors(prev => ({ ...prev, [name]: null }));
  };


const handleAddUserSubmit = async (e) => {
  e.preventDefault();
  setNeed(prev => !prev);

  if (!validate()) return;

  setIsSubmitting(true);

  try {
    setUserData(prev => [...prev, newUser]);
  } catch (err) {
    alert("Error adding user: " + err.message);
  } finally {
    setIsSubmitting(false);
  }
};

  const handleDelete = (id) => {
    setUserData(userData.filter((user) => user.id !== id));
  };

  const handleEdit = (user) => {
      setEditId(user.id);
      setFormData(user);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!formData.name || !formData.email || !formData.company || !formData.age) {
      alert("All fields are required!");
      return;
    }

    setUserData(
      userData.map((user) =>
        user.id === editId ? { ...formData, id: editId } : user
      )
    );

    setEditId(null);
  };

  const handleCancel = () => {
    setEditId(null);
  };

  const handleSortByAge = ()=> {
    setUserData([...userData].sort((a, b) => a.age - b.age));
  };

   const handleSortByCompany = ()=> {
     setUserData([...userData].sort((a, b) => a.company.localeCompare(b.company)));

  };

   const handleSortByName = ()=> {
     setUserData([...userData].sort((a, b) => a.name.localeCompare(b.name)));
  };

  const filteredData = userData.filter((user) =>
    user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  function Reset(){
    setUserData(fil)
  }

  function handleCh(e){
    const selectedGender = e.target.value;
    Reset();
     if(selectedGender==="Male"){
       setUserData(
         [...fil].filter((user) =>
          {
            if(user.gender=="male"){
              return true;
            }
          }
        )
      )
      }
      else if(selectedGender==="Female"){
        setUserData(
          [...fil].filter((user) =>
            {
              if(user.gender=="female"){
                return true;
              }
            }
          )
        )
      }
  }

function handleChAge(e){
    const selectedGender = e.target.value;
    Reset();
     if(selectedGender==="18-25"){
       setUserData(
         [...fil].filter((user) =>
          {
            if(user.age>=18&&user.age<=25){
              return true;
            }
          }
        )
      )
      }
      else if(selectedGender==="26-35"){
        setUserData(
          [...fil].filter((user) =>
            {
              if(user.age>=26&&user.age<=35){
                return true;
              }
            }
          )
        )
      }
      else{
        setUserData(
          [...fil].filter((user) =>
            {
              if(user.age>=36&&user.age<=50){
                return true;
              }
            }
          )
        )
      }
  }



  function B(){
    setTab((tab)?false:true);
    console.log(tab);
  }


  function handleChActive(e){
    const selectedGender = e.target.value;
    Reset();
     if(selectedGender==="All"){
       setUserData(
         [...fil].filter((user) =>
          {
              return true;
          }
        )
      )
      }
      else if(selectedGender==="Active"){
        setUserData(
          [...fil].filter((user) =>
            {
              if(user.isActive){
                return true;
              }
            }
          )
        )
      }
      else{
        setUserData(
          [...fil].filter((user) =>
            {
              if(!user.isActive){
                return true;
              }
            }
          )
        )
      }
  }



  function AddUser(){
    setNeed(need?(false):true)
  }


  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  if (loading) return <p>Loading user details...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!userData.length) return <p>No user data found.</p>;

  return (
<div id="Overall">
           
      <div  id="over">

               <div>
                 <h3> User Dashboard Management</h3>
               </div>

               <div id="userLast">
                   <h3><a href="/dashboard">Dashboard</a></h3>
                   <div>KB</div>
               </div>
        
      </div>

      <div id="filterButton">

         <label> Search By Name </label>
                <input type="text" placeholder="Search by name..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ marginBottom: "10px", padding: "5px" }}/>

              <button onClick={handleSortByAge} className="overButton">
                sortByAge
              </button>

              <button onClick={handleSortByCompany} className="overButton">
                sortBycompany
              </button>

              <button onClick={handleSortByName} className="overButton">
                sortByName
              </button>

              <button onClick={Reset} className="overButton">Reset</button>

              <button onClick={AddUser} className="overButton">Add User</button>

              {/* <button onClick={B} className="overButton"> Table Formate </button> */}

      </div>

      <div id="SelectsBar">
              
              <select onChange={handleCh} >
                <option value="">-- Select Gender --</option>
                <option value="All">All</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select> 


              <select onChange={handleChAge} >
                <option value="">Select Age</option>
                <option value="18-25">18-25</option>
                <option value="26-35">26-35</option>
                <option value="36-50">36-50</option>
              </select> 

              <select onChange={handleChActive} >
                <option value="">Select IsActive</option>
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="InActive">InActive</option>
              </select>
      
      </div>  



      <div id="ii">
         {/* <h2>User Card</h2> */}

         {need?(



   <section style={{ border: "1px solid #007bff", padding: "20px", borderRadius: "8px", marginBottom: "30px", width:"auto"}}>
        <h3 style={{ marginTop: 0 }}>Add New User</h3>
        <form onSubmit={handleAddUserSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
          <div>
            <input style={{width: "90%"}} name="name" placeholder="Name" value={newUser.name} onChange={handleAddUserChange} />
            {formErrors.name && <p style={{ color: "red", fontSize: "11px", margin: "4px 0" }}>{formErrors.name}</p>}
          </div>
          <div>
            <input style={{width: "90%"}} name="email" placeholder="Email" value={newUser.email} onChange={handleAddUserChange} />
            {formErrors.email && <p style={{ color: "red", fontSize: "11px", margin: "4px 0" }}>{formErrors.email}</p>}
          </div>
          <div>
            <input style={{width: "90%"}} name="phone" placeholder="Phone" value={newUser.phone} onChange={handleAddUserChange} />
            {formErrors.phone && <p style={{ color: "red", fontSize: "11px", margin: "4px 0" }}>{formErrors.phone}</p>}
          </div>
          <div>
            <input style={{width: "90%"}} name="age" type="number" placeholder="Age" value={newUser.age} onChange={handleAddUserChange} />
            {formErrors.age && <p style={{ color: "red", fontSize: "11px", margin: "4px 0" }}>{formErrors.age}</p>}
          </div>
          <input style={{width: "90%"}} name="company" placeholder="Company" value={newUser.company} onChange={handleAddUserChange} />
          <select style={{width: "95%"}} name="gender" value={newUser.gender} onChange={handleAddUserChange}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <input style={{width: "90%"}} name="address" placeholder="Address" value={newUser.address} onChange={handleAddUserChange} />
          <input style={{width: "90%"}} name="favoriteFruit" placeholder="Favorite Fruit" value={newUser.favoriteFruit} onChange={handleAddUserChange} />
          <div>
            <input style={{width: "90%"}} name="latitude" placeholder="Latitude" value={newUser.latitude} onChange={handleAddUserChange} />
            {formErrors.latitude && <p style={{ color: "red", fontSize: "11px", margin: "4px 0" }}>{formErrors.latitude}</p>}
          </div>
          <div>
            <input style={{width: "90%"}} name="longitude" placeholder="Longitude" value={newUser.longitude} onChange={handleAddUserChange} />
            {formErrors.longitude && <p style={{ color: "red", fontSize: "11px", margin: "4px 0" }}>{formErrors.longitude}</p>}
          </div>
          <input style={{width: "90%"}} name="tags" placeholder="Tags (comma separated)" value={newUser.tags} onChange={handleAddUserChange} />
          <input style={{width: "90%"}} name="friends" placeholder="Friends (comma separated)" value={newUser.friends} onChange={handleAddUserChange} />
          
          <button 
            type="submit" 
            disabled={isSubmitting}
            style={{ 
                gridColumn: "span 2", 
                padding: "12px", 
                background: isSubmitting ? "#ccc" : "#007bff", 
                color: "#fff", 
                border: "none", 
                borderRadius: "4px",
                cursor: isSubmitting ? "not-allowed" : "pointer"
            }}
          >
            {isSubmitting ? "Adding User..." : "Add User"}
          </button>
        </form>
      </section>):
            <></>

          }

      {currentItems.length > 0 ? (
        currentItems.map((element) => (
          <div
                          key={element.id}

                          className="container"
                          style={{
                          }}
                          >
                                  
                            {editId === element.id ? 
                            (
                                

                              (friend?<>
                                  {element.friends.map((ele)=>
                                    <p><strong>Friend{ele.id+1}:</strong>{ele.name}</p>
                                  )}
                              </>:
                              <>
                  <>
                                                      <input
                                                        type="text"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        placeholder="Name"
                                                      />
                                                      <input
                                                        type="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        placeholder="Email"
                                                      />
                                                      <input
                                                        type="text"
                                                        name="company"
                                                        value={formData.company}
                                                        onChange={handleChange}
                                                        placeholder="Company"
                                                      />
                                                      <input
                                                        type="number"
                                                        name="age"
                                                        value={formData.age}
                                                        onChange={handleChange}
                                                        placeholder="Age"
                                                      />
                                                      <button onClick={handleSave}>Save</button>
                                                      <button onClick={handleCancel}>Cancel</button>
                                                    </>
                              </>)
                              )
                            : (
                              
                              <div className="inner" className="profile-card">
                                           
                                    <div className="grid-item" className="profile-header">

                                        <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="User Photo"></img>
                                        <p><strong>Name:</strong> {element.name}</p>
                                        <p><strong>Email:</strong> {element.email}</p>
                                        <p><strong>Company:</strong> {element.company}</p>
                                        <p><strong>Age:</strong> {element.age}</p>
                                        <div>
                                        <iframe src={`https://www.google.com/maps?q=${element.latitude},${element.longitude}&z=15&output=embed`}></iframe>
                                        </div>
                                        <button onClick={() => {setfriend(false); handleEdit(element)}}>Edit</button>
                                        <button onClick={() => {setfriend(false); handleDelete(element.id)}}>Delete</button>
                                        <button onClick={() =>  {setfriend(friend?(false):true); handleEdit(element);}}> view Friends </button>

                                    </div>

{/*                                   
                                  <table>

                                        <thead >
                                          <tr>
                                            <th>Name</th>
                                            <th>Emai;</th>
                                            <th>Company</th>
                                            <th>Age</th>
                                          </tr>
                                        </thead>

                                        <tbody>
                                            <tr keyel={element.name}>
                                                <td>{element.name}</td>
                                                <td>{element.email}</td>
                                                <td>{element.company}</td>
                                                <td>{element.age}</td>
                                            </tr>
                                        </tbody>

                                  </table>  */}
                                 
                              </div>)
                            }

          </div>
        ))
      ) : (
        <p>No results found.</p>
      )}

            {/* <div style={{ marginTop: "10px" }}>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  disabled={currentPage === i + 1}
                  style={{ margin: "2px" }}
                >
                  {i + 1}
                </button>
              ))}
            </div> */}

      </div>

      <div style={{ marginTop: "10px" }}>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  disabled={currentPage === i + 1}
                  style={{ margin: "2px" }}
                >
                  {i + 1}
                </button>
              ))}
            </div>

    </div>
  );
}

export default UserDetails;





