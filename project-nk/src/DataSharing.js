import React, { useState ,useEffect} from 'react';
import axios from 'axios';

const DataSharing = () => {
  const [storage, setStorage] = useState({
    id: sessionStorage.getItem("id") || "",
    name: sessionStorage.getItem("name") || "",
    city: sessionStorage.getItem("city") || "",
    state: sessionStorage.getItem("state") || "",
  });

  const handleChange = (e) => {
    sessionStorage.setItem(e.target.name, e.target.value);
    setStorage({ ...storage, [e.target.name]: e.target.value });
  };

  const postData = () => {
   // e.preventDefault();
    axios.put("http://localhost:5000/addDetail/${storage.id}",storage)
    //   .then((res) => console.log("Success:", res.data))
    //   .catch((err) => console.log("Error:", err));
  }
  useEffect(()=>{
    axios.get("http://localhost:5000/addDetail")
    .then(res=>console.log(res.data))
  })

  return (
    <form onSubmit={postData}>
      <label>id</label>
      <input name="id" onChange={handleChange} value={storage.id} /><br />
      <label>name</label>
      <input name="name" onChange={handleChange} value={storage.name} /><br />
      <label>city</label>
      <input name="city" onChange={handleChange} value={storage.city} /><br />
      <label>state</label>
      <input name="state" onChange={handleChange} value={storage.state} /><br />
      <button type="submit">POST</button>
    </form>
  );
};

export default DataSharing;


