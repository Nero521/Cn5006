import React, { useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  let url = "http://localhost:5000/";

  useEffect(() => {
    axios.post(url + "deleteBook/" + id).then(() => {
      navigate("/DisplayBooksF1");
    });
  }, [id]);

  return (
    <div>
      <h3>Deleting book...</h3>
    </div>
  );
}
